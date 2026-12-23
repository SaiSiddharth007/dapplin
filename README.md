# Dapplin

A free learning world for Kindergarten to Class 7, taught and spoken in English, Hindi or Telugu. Pip, a little Indian pitta, guides every lesson, and each finished lesson brings a new animal friend home.

**Live:** https://dapplin.vercel.app

Created by [Meesala Prasada Rao](https://meesala-prasadarao.vercel.app) ([LinkedIn](https://www.linkedin.com/in/prasada-rao-meesala-46678b67/)), SGT Teacher and State Resource Person, MPPS, Patharega, RB Puram, Vizianagaram.

*Dapple* is an old English word for patches of colour; *-lin* echoes *-ling*, "little one", as in duckling. Pip is an Indian pitta: "Navrang" (nine colours) in Hindi, and *pitta* itself is a Telugu word.

## What is inside

The child picks a learning language every time the site opens, and a class once. Everything is then taught, spoken and written in that language.

| Subject | Lessons |
| --- | --- |
| Telugu, Hindi, English | Letters to trace, vowel signs or sound families, 168 picture words, numbers, days and months, everyday talk, sentence trains, reading, letter writing, poems and grammar up to Class 7 |
| Telugu Grammar | 22 lessons, from varnamala to sandhi, samasa, alankara and chandas |
| Maths | 51 lessons, from counting to algebra, percent, interest and probability |
| Science, Living World | 49 lessons, with touchable experiments, several in 3D |
| Our World | 16 lessons: helpers, maps, India, Andhra Pradesh and Telangana, freedom, the Constitution, safety and money |
| Stories, Good Heart | 22 stories, true and traditional, with a choice to make in each |

More than 6,600 recorded voice lines light up word by word as they are read. No accounts, adverts, tracking or server.

## Run it

```
npm install
npm run dev       # develop
npm run build     # typecheck and build into dist/
npm run check     # check every lesson, picture and voice clip
npm run preview   # serve dist/ on port 4180
node scripts/robot.mjs http://localhost:4180 en te/v0,maths/add1   # a robot child plays lessons
node scripts/e2e.mjs http://localhost:4180 /tmp/shots              # first visit, offline, slow phone, no 3D
```

## Change the lessons

Lessons are plain data in `src/content`; every text is `[English, Hindi, Telugu]`. Class 3 to 7 lessons and Our World are in `upper.ts` and `upper2.ts`. After editing:

```
python3 -m venv .venv && .venv/bin/pip install edge-tts miniaudio numpy lameenc
npm run voices    # records only the new lines
npm run check
```

## Make new pictures

`scripts/studio` is a small film studio: it places 3D models on a set, lights them softly and renders covers, story stills and Pip's animation. It has its own `package.json` and is never shipped to children.

See [docs/SCALE.md](docs/SCALE.md) before a large launch, [docs/LEARNING.md](docs/LEARNING.md) for the research behind the design, and [docs/CREDITS.md](docs/CREDITS.md) for licences.
