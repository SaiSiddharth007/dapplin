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
T('sea','🐬',['In the sea','समुद्र में','సముద్రంలో'],`
🐬|dolphin|डॉल्फ़िन|డాల్ఫిన్
🐋|whale|व्हेल|తిమింగలం
🦈|shark|शार्क|సొరచేప
🦀|crab|केकड़ा|పీత
🐙|octopus|ऑक्टोपस|ఆక్టోపస్
🐚|shell|शंख|శంఖం
🦐|prawn|झींगा|రొయ్య
🌟|starfish|तारा मछली|నక్షత్ర చేప`),
T('bugs','🕷️',['Tiny creatures','नन्हे जीव','చిట్టి ప్రాణులు'],`
🪰|fly|मक्खी|ఈగ
🦟|mosquito|मच्छर|దోమ
🕷️|spider|मकड़ी|సాలీడు
🦗|grasshopper|टिड्डा|మిడత
🐌|snail|घोंघा|నత్త
🪱|earthworm|केंचुआ|వానపాము
🦂|scorpion|बिच्छू|తేలు
🐛|caterpillar|इल्ली|గొంగళి పురుగు`),
T('wear','👕',['What I wear','मेरे कपड़े','నా దుస్తులు'],`
👕|shirt|कमीज़|చొక్కా
👖|trousers|पैंट|ప్యాంటు
🥻|sari|साड़ी|చీర
👞|shoes|जूते|బూట్లు
🧢|cap|टोपी|టోపీ
🧦|socks|मोज़े|సాక్సులు
👓|glasses|चश्मा|కళ్ళజోడు
💍|ring|अँगूठी|ఉంగరం`),
T('jobs','👨‍🌾',['When I grow up','बड़े होकर','పెద్దయ్యాక'],`
👨‍⚕️|doctor|डॉक्टर|వైద్యుడు
👨‍🌾|farmer|किसान|రైతు
👮‍♂️|police officer|पुलिस अधिकारी|పోలీసు
👨‍🍳|cook|रसोइया|వంటవాడు
🧑‍✈️|pilot|पायलट|పైలట్
👷|builder|राजमिस्त्री|తాపీ మేస్త్రి
🧑‍🎨|artist|चित्रकार|చిత్రకారుడు
🧑‍🚒|firefighter|दमकलकर्मी|అగ్నిమాపక సిబ్బంది`),
T('town','🌉',['Places to go','घूमने की जगहें','వెళ్ళే ప్రదేశాలు'],`
🏥|hospital|अस्पताल|ఆసుపత్రి
🏬|market|बाज़ार|మార్కెట్
🌉|bridge|पुल|వంతెన
🏖️|beach|समुद्र तट|సముద్ర తీరం
🚉|railway station|रेलवे स्टेशन|రైల్వే స్టేషన్
🏞️|river|नदी|నది
🌲|forest|जंगल|అడవి
🏪|shop|दुकान|దుకాణం`),
T('games','🏏',['Games we play','हमारे खेल','మన ఆటలు'],`
🏏|cricket|क्रिकेट|క్రికెట్
🪁|kite|पतंग|గాలిపటం
♟️|chess|शतरंज|చదరంగం
🏸|badminton|बैडमिंटन|బ్యాడ్మింటన్
⚽|football|फ़ुटबॉल|ఫుట్‌బాల్
🏀|basketball|बास्केटबॉल|బాస్కెట్‌బాల్
🏑|hockey|हॉकी|హాకీ
🛝|swing|झूला|ఊయల`),
];
export const DAYS: T3[] = `Monday|सोमवार|సోమవారం
Tuesday|मंगलवार|మంగళవారం
Wednesday|बुधवार|బుధవారం
Thursday|गुरुवार|గురువారం
Friday|शुक्रवार|శుక్రవారం
Saturday|शनिवार|శనివారం
Sunday|रविवार|ఆదివారం`.split('\n').map(r => r.split('|') as unknown as T3);
export const MONTHS: T3[] = `January|जनवरी|జనవరి
February|फ़रवरी|ఫిబ్రవరి
March|मार्च|మార్చి
April|अप्रैल|ఏప్రిల్
May|मई|మే
June|जून|జూన్
July|जुलाई|జూలై
August|अगस्त|ఆగస్టు
September|सितंबर|సెప్టెంబర్
October|अक्टूबर|అక్టోబర్
November|नवंबर|నవంబర్
December|दिसंबर|డిసెంబర్`.split('\n').map(r => r.split('|') as unknown as T3);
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
{ id: 'shop', pic: '🏪', title: ['At the shop','दुकान पर','దుకాణంలో'], rows: rows(`
💰|How much is this?|यह कितने का है?|ఇది ఎంత?
🍌|I want six bananas.|मुझे छह केले चाहिए।|నాకు ఆరు అరటిపండ్లు కావాలి.
👜|Please give me a bag.|कृपया एक थैला दीजिए।|దయచేసి ఒక సంచి ఇవ్వండి.
🪙|Here is the money.|यह लीजिए पैसे।|ఇదిగో డబ్బు.
👍|These are very fresh.|ये बहुत ताज़े हैं।|ఇవి చాలా తాజాగా ఉన్నాయి.
🙏|Thank you, I will come again.|धन्यवाद, मैं फिर आऊँगा।|ధన్యవాదాలు, మళ్ళీ వస్తాను.`) },
{ id: 'doc', pic: '🤒', title: ['When I am ill','जब मैं बीमार हूँ','నాకు బాగా లేనప్పుడు'], rows: rows(`
🤒|I have a fever.|मुझे बुखार है।|నాకు జ్వరం వచ్చింది.
🦷|My tooth hurts.|मेरे दाँत में दर्द है।|నా పన్ను నొప్పిగా ఉంది.
👨‍⚕️|Let us go to the doctor.|चलो डॉक्टर के पास चलें।|డాక్టరు దగ్గరికి వెళ్దాం.
💊|Take this medicine.|यह दवा लो।|ఈ మందు వేసుకో.
😴|You must rest today.|आज तुम्हें आराम करना है।|ఈ రోజు నువ్వు విశ్రాంతి తీసుకోవాలి.
😊|I feel better now.|अब मुझे अच्छा लग रहा है।|ఇప్పుడు నాకు బాగుంది.`) },
{ id: 'road', pic: '🚌', title: ['On the way','रास्ते में','దారిలో'], rows: rows(`
🚌|Where does this bus go?|यह बस कहाँ जाती है?|ఈ బస్సు ఎక్కడికి వెళ్తుంది?
🏫|I want to go to school.|मुझे स्कूल जाना है।|నేను బడికి వెళ్ళాలి.
👉|Turn left here.|यहाँ बाएँ मुड़ो।|ఇక్కడ ఎడమకు తిరుగు.
🚶|Walk on the side of the road.|सड़क के किनारे चलो।|రోడ్డు పక్కన నడువు.
🚗|Stop! A car is coming.|रुको! गाड़ी आ रही है।|ఆగు! కారు వస్తోంది.
🏠|We have reached home.|हम घर पहुँच गए।|మనం ఇంటికి చేరాం.`) },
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
{ id: 's3', title: ['Sentences about time','समय के वाक्य','సమయం గురించి వాక్యాలు'], rows: rows(`
🌅|I wake up early every morning|मैं रोज़ सुबह जल्दी उठता हूँ|నేను రోజూ ఉదయం త్వరగా లేస్తాను
🦷|I brush my teeth two times|मैं दो बार दाँत साफ़ करता हूँ|నేను రెండుసార్లు పళ్ళు తోముకుంటాను
📚|We will read a story tonight|हम आज रात कहानी पढ़ेंगे|మేము ఈ రాత్రి కథ చదువుతాము
🪁|Yesterday we flew a big kite|कल हमने बड़ी पतंग उड़ाई|నిన్న మేము పెద్ద గాలిపటం ఎగరేశాము
🌧️|It may rain in the evening|शाम को बारिश हो सकती है|సాయంత్రం వర్షం రావచ్చు`) },
{ id: 's4', title: ['Sentences with a reason','कारण वाले वाक्य','కారణంతో వాక్యాలు'], rows: rows(`
☂️|Take an umbrella because it is raining|छाता लो क्योंकि बारिश हो रही है|వర్షం పడుతోంది కాబట్టి గొడుగు తీసుకో
💧|Drink water when you are thirsty|प्यास लगे तो पानी पियो|దాహం వేస్తే నీళ్ళు తాగు
🌳|Trees give us shade and fruit|पेड़ हमें छाया और फल देते हैं|చెట్లు మనకు నీడను పండ్లను ఇస్తాయి
🤝|Good friends always help each other|अच्छे दोस्त हमेशा मदद करते हैं|మంచి స్నేహితులు ఎప్పుడూ సహాయం చేసుకుంటారు
📖|If you read daily you will learn fast|रोज़ पढ़ोगे तो जल्दी सीखोगे|రోజూ చదివితే త్వరగా నేర్చుకుంటావు`) },
];
