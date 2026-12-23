import type { T3 } from '../core/types';
export type W = { pic: string; t: T3 };
export type Theme = { id: string; pic: string; title: T3; words: W[] };
const rows = (s: string): W[] => s.trim().split('\n').map(r => { const [p, e, h, t] = r.split('|').map(x => x.trim()); return { pic: p, t: [e, h, t] }; });
const T = (id: string, pic: string, title: T3, s: string): Theme => ({ id, pic, title, words: rows(s) });

export const THEMES: Theme[] = [
T('family','🏡',['My family','मेरा परिवार','నా కుటుంబం'],`
👩|mother|माँ|అమ్మ
👨|father|पिता|నాన్న
👵|grandmother|दादी|అమ్మమ్మ
👴|grandfather|दादा|తాతయ్య
👧|girl|लड़की|అమ్మాయి
👦|boy|लड़का|అబ్బాయి
👶|baby|शिशु|పాపాయి
🤝|friend|दोस्त|స్నేహితుడు`),
T('fruit','🥭',['Juicy fruit','रसीले फल','తియ్యని పండ్లు'],`
🥭|mango|आम|మామిడి పండు
🍌|banana|केला|అరటి పండు
🍎|apple|सेब|ఆపిల్
🍇|grapes|अंगूर|ద్రాక్ష
🍉|watermelon|तरबूज़|పుచ్చకాయ
🍍|pineapple|अनानास|అనాస పండు
🥥|coconut|नारियल|కొబ్బరికాయ
🍋|lemon|नींबू|నిమ్మకాయ`),
T('pets','🐶',['Animals at home','घर के जानवर','ఇంటి జంతువులు'],`
🐄|cow|गाय|ఆవు
🐕|dog|कुत्ता|కుక్క
🐈|cat|बिल्ली|పిల్లి
🐐|goat|बकरी|మేక
🐓|hen|मुर्गी|కోడి
🐎|horse|घोड़ा|గుర్రం
🐃|buffalo|भैंस|గేదె
🐇|rabbit|खरगोश|కుందేలు`),
T('wild','🐘',['Animals in the wild','जंगल के जानवर','అడవి జంతువులు'],`
🐘|elephant|हाथी|ఏనుగు
🐅|tiger|बाघ|పులి
🦁|lion|शेर|సింహం
🐒|monkey|बंदर|కోతి
🐻|bear|भालू|ఎలుగుబంటి
🦌|deer|हिरन|జింక
🐍|snake|साँप|పాము
🐢|tortoise|कछुआ|తాబేలు`),
T('birds','🦜',['Birds and tiny friends','पक्षी और नन्हे दोस्त','పక్షులు, చిట్టి నేస్తాలు'],`
🦜|parrot|तोता|చిలుక
🦚|peacock|मोर|నెమలి
🐦|sparrow|गौरैया|పిచ్చుక
🦆|duck|बत्तख|బాతు
🦉|owl|उल्लू|గుడ్లగూబ
🦋|butterfly|तितली|సీతాకోకచిలుక
🐝|bee|मधुमक्खी|తేనెటీగ
🐜|ant|चींटी|చీమ`),
T('body','👀',['My body','मेरा शरीर','నా శరీరం'],`
👁️|eye|आँख|కన్ను
👂|ear|कान|చెవి
👃|nose|नाक|ముక్కు
👄|mouth|मुँह|నోరు
🦷|tooth|दाँत|పన్ను
✋|hand|हाथ|చెయ్యి
🦶|foot|पैर|పాదం
💪|arm|बाँह|భుజం`),
T('food','🍛',['Yummy food','स्वादिष्ट खाना','రుచికరమైన ఆహారం'],`
🍚|rice|चावल|అన్నం
🫓|roti|रोटी|రొట్టె
🥛|milk|दूध|పాలు
🥚|egg|अंडा|గుడ్డు
🧂|salt|नमक|ఉప్పు
🍯|honey|शहद|తేనె
💧|water|पानी|నీళ్ళు
🍲|curry|सब्ज़ी|కూర`),
T('veg','🥕',['Crunchy vegetables','ताज़ी सब्ज़ियाँ','తాజా కూరగాయలు'],`
🍅|tomato|टमाटर|టమాటా
🧅|onion|प्याज़|ఉల్లిపాయ
🥔|potato|आलू|బంగాళాదుంప
🥕|carrot|गाजर|క్యారెట్
🍆|brinjal|बैंगन|వంకాయ
🌶️|chilli|मिर्च|మిరపకాయ
🥒|cucumber|खीरा|దోసకాయ
🧄|garlic|लहसुन|వెల్లుల్లి`),
T('sky','🌈',['Sky and nature','आकाश और प्रकृति','ఆకాశం, ప్రకృతి'],`
☀️|sun|सूरज|సూర్యుడు
🌙|moon|चाँद|చందమామ
⭐|star|तारा|నక్షత్రం
☁️|cloud|बादल|మేఘం
🌧️|rain|बारिश|వర్షం
🌳|tree|पेड़|చెట్టు
🌸|flower|फूल|పువ్వు
⛰️|mountain|पहाड़|కొండ`),
T('home','🏠',['Things at home','घर की चीज़ें','ఇంట్లో వస్తువులు'],`
🏠|house|घर|ఇల్లు
🚪|door|दरवाज़ा|తలుపు
🪑|chair|कुर्सी|కుర్చీ
🛏️|bed|बिस्तर|మంచం
💡|light|बत्ती|దీపం
🔑|key|चाबी|తాళంచెవి
🕰️|clock|घड़ी|గడియారం
🥄|spoon|चम्मच|చెంచా`),
T('school','🏫',['My school','मेरा स्कूल','మా బడి'],`
🏫|school|विद्यालय|బడి
📖|book|किताब|పుస్తకం
✏️|pencil|पेंसिल|పెన్సిల్
🎒|bag|बस्ता|సంచి
👩‍🏫|teacher|शिक्षिका|ఉపాధ్యాయురాలు
📝|paper|काग़ज़|కాగితం
⚽|ball|गेंद|బంతి
🔔|bell|घंटी|గంట`),
T('go','🚂',['Things that go','चलने वाली चीज़ें','ప్రయాణ వాహనాలు'],`
🚌|bus|बस|బస్సు
🚂|train|रेलगाड़ी|రైలు
🚲|bicycle|साइकिल|సైకిల్
🚗|car|गाड़ी|కారు
🛶|boat|नाव|పడవ
✈️|aeroplane|हवाई जहाज़|విమానం
🛺|auto rickshaw|ऑटो रिक्शा|ఆటో
🚀|rocket|रॉकेट|రాకెట్`),
T('colour','🎨',['Colours','रंग','రంగులు'],`
🔴|red|लाल|ఎరుపు
🔵|blue|नीला|నీలం
🟢|green|हरा|ఆకుపచ్చ
🟡|yellow|पीला|పసుపు
⚫|black|काला|నలుపు
⚪|white|सफ़ेद|తెలుపు
🟠|orange|नारंगी|నారింజ రంగు
🟤|brown|भूरा|గోధుమ రంగు`),
T('feel','😊',['How I feel','मेरे भाव','నా భావాలు'],`
😊|happy|खुश|సంతోషం
😢|sad|उदास|బాధ
😠|angry|गुस्सा|కోపం
😨|scared|डर|భయం
😴|sleepy|नींद|నిద్ర
😮|surprised|हैरान|ఆశ్చర్యం
🤒|ill|बीमार|జ్వరం
😂|laughter|हँसी|నవ్వు`),
T('act','🏃',['Things I do','मेरे काम','నేను చేసే పనులు'],`
🏃|run|दौड़ना|పరుగెత్తడం
🚶|walk|चलना|నడవడం
😋|eat|खाना|తినడం
💃|dance|नाचना|నాట్యం చేయడం
🎤|sing|गाना|పాడడం
📚|read|पढ़ना|చదవడం
✍️|write|लिखना|రాయడం
🏊|swim|तैरना|ఈత కొట్టడం`),
];
export const NUMS: T3[] = `one|एक|ఒకటి
two|दो|రెండు
three|तीन|మూడు
four|चार|నాలుగు
five|पाँच|ఐదు
six|छह|ఆరు
seven|सात|ఏడు
eight|आठ|ఎనిమిది
nine|नौ|తొమ్మిది
ten|दस|పది
eleven|ग्यारह|పదకొండు
twelve|बारह|పన్నెండు
thirteen|तेरह|పదమూడు
fourteen|चौदह|పద్నాలుగు
fifteen|पंद्रह|పదిహేను
sixteen|सोलह|పదహారు
seventeen|सत्रह|పదిహేడు
eighteen|अठारह|పద్దెనిమిది
nineteen|उन्नीस|పంతొమ్మిది
twenty|बीस|ఇరవై`.split('\n').map(r => r.split('|') as unknown as T3);
export const TENS: T3[] = `ten|दस|పది
twenty|बीस|ఇరవై
thirty|तीस|ముప్పై
forty|चालीस|నలభై
fifty|पचास|యాభై
sixty|साठ|అరవై
seventy|सत्तर|డెబ్బై
eighty|अस्सी|ఎనభై
ninety|नब्बे|తొంభై
one hundred|सौ|వంద`.split('\n').map(r => r.split('|') as unknown as T3);

/** Real talk: phrases children can use the same day. */
export const TALK: { id: string; pic: string; title: T3; rows: W[] }[] = [
{ id: 'hello', pic: '👋', title: ['Hello, friend!','नमस्ते, दोस्त!','నమస్తే, నేస్తం!'], rows: rows(`
👋|Hello! How are you?|नमस्ते! आप कैसे हैं?|నమస్తే! మీరు ఎలా ఉన్నారు?
😊|I am fine.|मैं ठीक हूँ।|నేను బాగున్నాను.
🏷️|What is your name?|आपका नाम क्या है?|మీ పేరు ఏమిటి?
🙏|Thank you.|धन्यवाद।|ధన్యవాదాలు.
🌅|Good morning!|सुप्रभात!|శుభోదయం!
🤝|Will you be my friend?|क्या तुम मेरे दोस्त बनोगे?|నువ్వు నా స్నేహితుడివి అవుతావా?`) },
{ id: 'home', pic: '🍽️', title: ['At home','घर पर','ఇంట్లో'], rows: rows(`
😋|I am hungry.|मुझे भूख लगी है।|నాకు ఆకలిగా ఉంది.
💧|Please give me water.|कृपया मुझे पानी दीजिए।|దయచేసి నాకు నీళ్ళు ఇవ్వండి.
👍|This is very tasty!|यह बहुत स्वादिष्ट है!|ఇది చాలా రుచిగా ఉంది!
🏠|Come to my house.|मेरे घर आओ।|మా ఇంటికి రా.
😴|I am going to sleep.|मैं सोने जा रही हूँ।|నేను నిద్రపోతున్నాను.
❤️|I love you, Mother.|माँ, मैं आपसे प्यार करती हूँ।|అమ్మా, నువ్వంటే నాకు చాలా ఇష్టం.`) },
{ id: 'class', pic: '🙋', title: ['In class','कक्षा में','తరగతిలో'], rows: rows(`
🙋|May I ask a question?|क्या मैं एक सवाल पूछूँ?|నేను ఒక ప్రశ్న అడగవచ్చా?
🤔|I do not understand.|मुझे समझ नहीं आया।|నాకు అర్థం కాలేదు.
🔁|Please say it again.|कृपया फिर से बोलिए।|దయచేసి మళ్ళీ చెప్పండి.
💡|Now I understand!|अब मुझे समझ आ गया!|ఇప్పుడు నాకు అర్థమైంది!
✏️|Can I borrow your pencil?|क्या मैं तुम्हारी पेंसिल ले सकता हूँ?|నీ పెన్సిల్ తీసుకోవచ్చా?
🎉|I finished my work.|मेरा काम पूरा हो गया।|నా పని పూర్తయింది.`) },
{ id: 'play', pic: '🪁', title: ['Out to play','खेल के मैदान में','ఆటల్లో'], rows: rows(`
🏃|Come, let us play!|आओ, खेलें!|రా, ఆడుకుందాం!
🔄|Now it is your turn.|अब तुम्हारी बारी है।|ఇప్పుడు నీ వంతు.
🆘|Please help me.|कृपया मेरी मदद कीजिए।|దయచేసి నాకు సహాయం చేయండి.
😔|I am sorry.|मुझे माफ़ कर दो।|నన్ను క్షమించు.
🏆|You played very well!|तुम बहुत अच्छा खेले!|నువ్వు చాలా బాగా ఆడావు!
👋|See you tomorrow!|कल मिलेंगे!|రేపు కలుద్దాం!`) },
];
/** Sentence trains: words the child couples together in order. */
export const SENT: { id: string; title: T3; rows: W[] }[] = [
{ id: 's1', title: ['First sentence trains','पहली वाक्य-रेल','మొదటి వాక్యాల రైలు'], rows: rows(`
🐕|This is a dog|यह एक कुत्ता है|ఇది ఒక కుక్క
🥭|I eat a mango|मैं आम खाता हूँ|నేను మామిడి పండు తింటాను
☀️|The sun is hot|सूरज गरम है|సూర్యుడు వేడిగా ఉంటాడు
🐦|The bird can fly|चिड़िया उड़ सकती है|పక్షి ఎగరగలదు
📖|She reads a book|वह किताब पढ़ती है|ఆమె పుస్తకం చదువుతుంది`) },
{ id: 's2', title: ['Longer trains','लंबी वाक्य-रेल','పొడవైన రైలు'], rows: rows(`
🐘|The elephant is very big|हाथी बहुत बड़ा है|ఏనుగు చాలా పెద్దది
🏫|We go to school every day|हम रोज़ स्कूल जाते हैं|మేము రోజూ బడికి వెళ్తాము
🌧️|Children play in the rain|बच्चे बारिश में खेलते हैं|పిల్లలు వర్షంలో ఆడుతారు
👵|Grandmother tells a good story|दादी अच्छी कहानी सुनाती हैं|అమ్మమ్మ మంచి కథ చెబుతుంది
🌳|Birds live in the tree|पक्षी पेड़ पर रहते हैं|పక్షులు చెట్టు మీద ఉంటాయి`) },
];
