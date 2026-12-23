/** glyph | what Pip says | picture | example word | English | Hindi | Telugu meaning */
export type Lt = { ch: string; pic: string; word: string; m: [string, string, string] };
const P = (s: string): Lt[] => s.trim().split('\n').map(r => { const [ch, pic, word, e, h, t] = r.split('|').map(x => x.trim()); return { ch, pic, word, m: [e, h, t] }; });

export const TE_V = P(`
అ|👩|అమ్మ|mother|माँ|అమ్మ
ఆ|🐄|ఆవు|cow|गाय|ఆవు
ఇ|🏠|ఇల్లు|house|घर|ఇల్లు
ఈ|🪰|ఈగ|fly|मक्खी|ఈగ
ఉ|🐿️|ఉడుత|squirrel|गिलहरी|ఉడుత
ఊ|🟣|ఊదా|violet|बैंगनी|ఊదా
ఋ|🧘|ఋషి|sage|ऋषि|ఋషి
ఎ|🐁|ఎలుక|mouse|चूहा|ఎలుక
ఏ|🐘|ఏనుగు|elephant|हाथी|ఏనుగు
ఐ|🖐️|ఐదు|five|पाँच|ఐదు
ఒ|🐫|ఒంటె|camel|ऊँट|ఒంటె
ఓ|🚢|ఓడ|ship|जहाज़|ఓడ
ఔ|💊|ఔషధం|medicine|दवा|ఔషధం
అం|🏪|అంగడి|shop|दुकान|అంగడి
అః|🏰|అంతఃపురం|palace rooms|अंतःपुर|అంతఃపురం`);
export const TE_C = P(`
క|🖊️|కలం|pen|कलम|కలం
ఖ|🗡️|ఖడ్గం|sword|तलवार|ఖడ్గం
గ|🔔|గంట|bell|घंटी|గంట
ఘ|🏺|ఘటం|clay pot|घड़ा|ఘటం
ఙ|📚|వాఙ్మయం|literature|साहित्य|వాఙ్మయం
చ|🛞|చక్రం|wheel|पहिया|చక్రం
ఛ|☂️|ఛత్రం|umbrella|छाता|ఛత్రం
జ|🧦|జత|pair|जोड़ी|జత
ఝ|🐟|ఝషం|fish|मछली|ఝషం
ఞ|🔬|విజ్ఞానం|science|विज्ञान|విజ్ఞానం
ట|🍅|టమాటా|tomato|टमाटर|టమాటా
ఠ|👮|ఠాణా|police station|थाना|ఠాణా
డ|🪘|డప్పు|drum|डफली|డప్పు
ఢ|🥁|ఢంకా|big drum|नगाड़ा|ఢంకా
ణ|🏹|బాణం|arrow|तीर|బాణం
త|🧺|తట్ట|basket|टोकरी|తట్ట
థ|🌡️|థర్మామీటర్|thermometer|थर्मामीटर|థర్మామీటర్
ద|📿|దండ|garland|माला|దండ
ధ|💰|ధనం|money|धन|ధనం
న|🦊|నక్క|fox|लोमड़ी|నక్క
ప|🛶|పడవ|boat|नाव|పడవ
ఫ|🍇|ఫలం|fruit|फल|ఫలం
బ|🏫|బడి|school|विद्यालय|బడి
భ|💂|భటుడు|guard|सिपाही|భటుడు
మ|☁️|మబ్బు|cloud|बादल|మబ్బు
య|🤖|యంత్రం|machine|यंत्र|యంత్రం
ర|🪚|రంపం|saw|आरी|రంపం
ల|🌿|లత|creeper|बेल|లత
వ|🍆|వంకాయ|brinjal|बैंगन|వంకాయ
శ|🐚|శంఖం|conch|शंख|శంఖం
ష|🐏|మేషం|ram|मेढ़ा|మేషం
స|🧼|సబ్బు|soap|साबुन|సబ్బు
హ|🦢|హంస|swan|हंस|హంస
ళ|🔒|తాళం|lock|ताला|తాళం
క్ష|💈|క్షవరం|haircut|बाल कटाई|క్షవరం
ఱ|🪶|ఱెక్క|wing|पंख|ఱెక్క`);
export const HI_V = P(`
अ|🍍|अनानास|pineapple|अनानास|అనాస పండు
आ|🥭|आम|mango|आम|మామిడి పండు
इ|🏢|इमारत|building|इमारत|భవనం
ई|🧱|ईंट|brick|ईंट|ఇటుక
उ|🦉|उल्लू|owl|उल्लू|గుడ్లగూబ
ऊ|🐫|ऊँट|camel|ऊँट|ఒంటె
ऋ|🧘|ऋषि|sage|ऋषि|ఋషి
ए|☝️|एक|one|एक|ఒకటి
ऐ|👓|ऐनक|glasses|ऐनक|కళ్ళజోడు
ओ|💧|ओस|dew|ओस|మంచు బిందువు
औ|👩|औरत|woman|औरत|స్త్రీ
अं|🍇|अंगूर|grapes|अंगूर|ద్రాక్ష
अः|🌅|प्रातः|dawn|प्रातः|ఉదయం`);
export const HI_C = P(`
क|🪷|कमल|lotus|कमल|తామర
ख|🐇|खरगोश|rabbit|खरगोश|కుందేలు
ग|🪴|गमला|flower pot|गमला|పూల కుండీ
घ|🏠|घर|house|घर|ఇల్లు
ङ|🪶|पङ्ख|feather|पंख|ఈక
च|🥄|चम्मच|spoon|चम्मच|చెంచా
छ|☂️|छाता|umbrella|छाता|గొడుగు
ज|🚢|जहाज़|ship|जहाज़|ఓడ
झ|🚩|झंडा|flag|झंडा|జెండా
ञ|🐾|पञ्जा|paw|पंजा|పంజా
ट|🍅|टमाटर|tomato|टमाटर|టమాటా
ठ|🛒|ठेला|cart|ठेला|బండి
ड|📦|डिब्बा|box|डिब्बा|డబ్బా
ढ|🥁|ढोल|drum|ढोल|డోలు
ण|🏹|बाण|arrow|बाण|బాణం
त|🍉|तरबूज़|watermelon|तरबूज़|పుచ్చకాయ
थ|👜|थैला|bag|थैला|సంచి
द|🚪|दरवाज़ा|door|दरवाज़ा|తలుపు
ध|💰|धन|money|धन|ధనం
न|🚰|नल|tap|नल|కుళాయి
प|🪁|पतंग|kite|पतंग|గాలిపటం
फ|🌸|फूल|flower|फूल|పువ్వు
ब|🚌|बस|bus|बस|బస్సు
भ|🐻|भालू|bear|भालू|ఎలుగుబంటి
म|🐟|मछली|fish|मछली|చేప
य|🤖|यंत्र|machine|यंत्र|యంత్రం
र|🪢|रस्सी|rope|रस्सी|తాడు
ल|🧄|लहसुन|garlic|लहसुन|వెల్లుల్లి
व|🌳|वन|forest|वन|అడవి
श|🍯|शहद|honey|शहद|తేనె
ष|🌧️|वर्षा|rain|वर्षा|వర్షం
स|🍎|सेब|apple|सेब|ఆపిల్
ह|🐘|हाथी|elephant|हाथी|ఏనుగు
क्ष|🔤|अक्षर|letter|अक्षर|అక్షరం
त्र|🔱|त्रिशूल|trident|त्रिशूल|త్రిశూలం
ज्ञ|💡|ज्ञान|knowledge|ज्ञान|జ్ఞానం`);
export const EN_A = P(`
A|🍎|apple|apple|सेब|ఆపిల్
B|⚽|ball|ball|गेंद|బంతి
C|🐈|cat|cat|बिल्ली|పిల్లి
D|🐕|dog|dog|कुत्ता|కుక్క
E|🐘|elephant|elephant|हाथी|ఏనుగు
F|🐟|fish|fish|मछली|చేప
G|🐐|goat|goat|बकरी|మేక
H|🎩|hat|hat|टोपी|టోపీ
I|🐞|insect|insect|कीड़ा|పురుగు
J|🧃|juice|juice|रस|పండ్ల రసం
K|🪁|kite|kite|पतंग|గాలిపటం
L|🦁|lion|lion|शेर|సింహం
M|🥭|mango|mango|आम|మామిడి పండు
N|🪺|nest|nest|घोंसला|గూడు
O|🍊|orange|orange|संतरा|నారింజ
P|🦜|parrot|parrot|तोता|చిలుక
Q|👸|queen|queen|रानी|రాణి
R|🐇|rabbit|rabbit|खरगोश|కుందేలు
S|☀️|sun|sun|सूरज|సూర్యుడు
T|🐅|tiger|tiger|बाघ|పులి
U|☂️|umbrella|umbrella|छाता|గొడుగు
V|🎻|violin|violin|वायलिन|వయోలిన్
W|🍉|watermelon|watermelon|तरबूज़|పుచ్చకాయ
X|📦|box|box|डिब्बा|డబ్బా
Y|🪀|yo-yo|yo-yo|यो-यो|యో-యో
Z|🦓|zebra|zebra|ज़ेबरा|జీబ్రా`);

/** Vowel signs: sign, name of the family letter with it */
export const TE_G = { base: 'క', row: ['క','కా','కి','కీ','కు','కూ','కృ','కె','కే','కై','కొ','కో','కౌ','కం','కః'], marks: ['✓','ా','ి','ీ','ు','ూ','ృ','ె','ే','ై','ొ','ో','ౌ','ం','ః'] };
export const TE_GW = P(`
కా|🥒|కాకరకాయ|bitter gourd|करेला|కాకరకాయ
కి|👑|కిరీటం|crown|मुकुट|కిరీటం
కీ|🐞|కీటకం|insect|कीड़ा|కీటకం
కు|🐕|కుక్క|dog|कुत्ता|కుక్క
కూ|🍲|కూర|curry|सब्ज़ी|కూర
కె|🌊|కెరటం|wave|लहर|కెరటం
కే|🎂|కేకు|cake|केक|కేకు
కై|🏔️|కైలాసం|Mount Kailash|कैलाश|కైలాసం
కొ|⛰️|కొండ|mountain|पहाड़|కొండ
కో|🐒|కోతి|monkey|बंदर|కోతి
కౌ|🤗|కౌగిలి|hug|गले लगना|కౌగిలి
కం|🌽|కంకి|corn cob|भुट्टा|కంకి`);
export const HI_GW = P(`
का|📝|काग़ज़|paper|काग़ज़|కాగితం
कि|📖|किताब|book|किताब|పుస్తకం
की|🐛|कीड़ा|insect|कीड़ा|పురుగు
कु|🐕|कुत्ता|dog|कुत्ता|కుక్క
कू|🗑️|कूड़ादान|dustbin|कूड़ादान|చెత్తబుట్ట
के|🍌|केला|banana|केला|అరటి పండు
कै|📷|कैमरा|camera|कैमरा|కెమెరా
को|🧥|कोट|coat|कोट|కోటు
कौ|🐦‍⬛|कौआ|crow|कौआ|కాకి
कं|🔮|कंचा|marble|कंचा|గోలీ`);
/** English sounds: pattern, words that share it */
export const EN_S: { id: string; pat: string; rows: [string, string][]; }[] = [
  { id: 'at', pat: '-at', rows: [['🐈','cat'],['🎩','hat'],['🦇','bat'],['🐀','rat']] },
  { id: 'en', pat: '-en', rows: [['🖊️','pen'],['🐓','hen'],['🔟','ten'],['👨','men']] },
  { id: 'ig', pat: '-ig', rows: [['🐖','pig'],['💇','wig'],['⛏️','dig'],['🐘','big']] },
  { id: 'og', pat: '-og', rows: [['🐕','dog'],['🐸','frog'],['🪵','log'],['🌫️','fog']] },
  { id: 'un', pat: '-un', rows: [['☀️','sun'],['🏃','run'],['🥯','bun'],['🎉','fun']] },
  { id: 'sh', pat: 'sh', rows: [['🚢','ship'],['🐟','fish'],['🐑','sheep'],['👞','shoe']] },
  { id: 'ch', pat: 'ch', rows: [['🪑','chair'],['🧀','cheese'],['🐥','chick'],['🍒','cherry']] },
  { id: 'th', pat: 'th', rows: [['👍','thumb'],['🧵','thread'],['🦷','tooth'],['🛁','bath']] },
  { id: 'ee', pat: 'ee', rows: [['🐝','bee'],['🌳','tree'],['🦶','feet'],['🐑','sheep']] },
  { id: 'oo', pat: 'oo', rows: [['🌙','moon'],['🥄','spoon'],['👢','boot'],['🏊','pool']] },
];
