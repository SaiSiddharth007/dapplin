"""Records every line in .tmp/lines.json with a natural neural voice, trims it, and writes public/v/<lang>/<id>.mp3.

Only missing clips are recorded, so it is safe to re-run after editing content.
With AZURE_SPEECH_KEY and AZURE_SPEECH_REGION set, it uses the official Azure Speech service (same voices, licensed for
publication). Without them it uses the edge-tts package, which needs no account.
"""
import asyncio, json, os, pathlib, re, sys, html, urllib.request
import lameenc, miniaudio, numpy as np

VOICE = {  # voice, pitch, rate: a bright, young, unhurried girl's voice
    "en": ("en-GB-HollieNeural", "+24Hz", "-9%"),
    "hi": ("hi-IN-SwaraNeural", "+28Hz", "-6%"),
    "te": ("te-IN-ShrutiNeural", "+22Hz", "-8%"),
}
# A few single letters are clearer with a tiny pause after them.
SOFTEN = {"ఉ": "ఉ, ఉ.", "ఇ": "ఇ, ఇ.", "ఒ": "ఒ, ఒ."}
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "v"
KEY, REGION = os.getenv("AZURE_SPEECH_KEY"), os.getenv("AZURE_SPEECH_REGION")
RATE = 24000

async def edge(l, text):
    import edge_tts
    v, p, r = VOICE[l]
    if len(text) <= 3: r = "-28%"  # single letters: slow and clear
    c = edge_tts.Communicate(text, v, pitch=p, rate=r, boundary="WordBoundary")
    audio, words = b"", []
    async for ch in c.stream():
        if ch["type"] == "audio": audio += ch["data"]
        elif ch["type"] == "WordBoundary": words.append(ch["offset"] / 1e7)
    return audio, words

def azure(l, text):
    v, p, r = VOICE[l]
    ssml = f"<speak version='1.0' xml:lang='{v[:5]}'><voice name='{v}'><prosody pitch='{p}' rate='{r}'>{html.escape(text)}</prosody></voice></speak>"
    q = urllib.request.Request(f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1", ssml.encode(), {
        "Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3", "User-Agent": "dapplin"})
    return urllib.request.urlopen(q, timeout=60).read(), []

def polish(mp3):
    a = np.array(miniaudio.decode(mp3, nchannels=1, sample_rate=RATE).samples, dtype=np.float32) / 32768
    loud = np.flatnonzero(np.abs(a) > 0.012)
    if not len(loud): raise ValueError("silent clip")
    s, e = max(0, loud[0] - int(.03 * RATE)), min(len(a), loud[-1] + int(.12 * RATE))
    a = a[s:e]
    rms = np.sqrt(np.mean(a[np.abs(a) > .01] ** 2))
    a = np.tanh(a * min(4, .13 / rms) * 1.05) * .95
    f = int(.02 * RATE); a[-f:] *= np.linspace(1, 0, f)
    enc = lameenc.Encoder(); enc.set_bit_rate(40); enc.set_in_sample_rate(RATE); enc.set_channels(1); enc.set_quality(2)
    return bytes(enc.encode((a * 32767).astype(np.int16).tobytes()) + enc.flush()), s / RATE, len(a) / RATE

async def main():
    lines = json.loads((ROOT / ".tmp/lines.json").read_text())
    todo = [x for x in lines if not (OUT / x["l"] / f'{x["id"]}.mp3').exists()]
    for l in VOICE: (OUT / l).mkdir(parents=True, exist_ok=True)
    tpath = ROOT / "scripts/timings.json"
    times = json.loads(tpath.read_text()) if tpath.exists() else {}
    sem, done, bad = asyncio.Semaphore(int(os.getenv("JOBS", "14"))), 0, []
    async def one(x):
        nonlocal done
        async with sem:
            for n in range(6):
                try:
                    raw, words = await (asyncio.to_thread(azure, x["l"], x["t"]) if KEY else edge(x["l"], SOFTEN.get(x["t"], x["t"])))
                    mp3, lead, dur = await asyncio.to_thread(polish, raw)
                    (OUT / x["l"] / f'{x["id"]}.mp3').write_bytes(mp3)
                    if len(words) == len(x["t"].split()) and len(words) > 4:
                        times[x["id"]] = [max(0, round((w - lead) * 100)) for w in words]
                    break
                except Exception as e:
                    err = e; await asyncio.sleep(1.5 * (n + 1))
            else: bad.append((x, str(err)[:80]))
        done += 1
        if done % 250 == 0: print(done, "/", len(todo), flush=True); tpath.write_text(json.dumps(times, separators=(",", ":")))
    await asyncio.gather(*(one(x) for x in todo))
    keep = {x["id"] for x in lines}
    times = {k: v for k, v in times.items() if k in keep}
    tpath.write_text(json.dumps(times, separators=(",", ":")))
    gone = [f for f in OUT.glob("*/*.mp3") if f.stem not in keep]
    for f in gone: f.unlink()
    print("recorded", len(todo) - len(bad), "failed", len(bad), "unused removed", len(gone), "timed", len(times))
    for b in bad[:20]: print("  ", b)
asyncio.run(main())
