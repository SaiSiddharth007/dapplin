import type { GramSet } from './gram';
export const GRAMMAR_HI: GramSet = { L: 'hi', list: [
{ id: 'sangya', pic: '🏷️', title: ['Naming words','संज्ञा','నామవాచకాలు'], slides: [
  { t: ['Sangya means noun','संज्ञा','సంజ్ఞా అంటే నామవాచకం'], b: ['The name of a person, place or thing is called sangya.','किसी व्यक्ति, जगह या चीज़ के नाम को संज्ञा कहते हैं।','మనిషి, ప్రదేశం, వస్తువు పేరును హిందీలో సంజ్ఞా అంటారు.'], eg: 'गीता|a name|नाम|గీత|👧\nदिल्ली|Delhi, a place|जगह|ఢిల్లీ|🏙️\nकिताब|book, a thing|चीज़|పుస్తకం|📖' }],
  sorts: [{ q: ['Person or thing?','व्यक्ति या चीज़?','మనిషా? వస్తువా?'], bins: ['व्यक्ति','चीज़'], items: ['माँ|राजा|बच्चा','कुर्सी|गेंद|घड़ी'] }],
  quiz: [{ q: ['Which word is a sangya?','संज्ञा कौन सी है?','సంజ్ఞా ఏది?'], o: ['पेड़','खाना खाया','सुंदर'] }] },
{ id: 'sarvnaam', pic: '🫵', title: ['I, you, he, she','सर्वनाम','సర్వనామాలు'], slides: [
  { t: ['Sarvanam stands in for a name','सर्वनाम','సర్వనామం'], b: ['Words used in place of a name are called sarvanam.','संज्ञा की जगह आने वाले शब्द सर्वनाम हैं।','పేరుకు బదులుగా వచ్చే పదాలు సర్వనామాలు.'], eg: 'मैं|I|मैं|నేను\nतुम|you, to a friend|तुम|నువ్వు\nआप|you, with respect|आप|మీరు\nवह|he or she|वह|అతడు, ఆమె\nहम|we|हम|మేము' }],
  quiz: [{ q: ['How do we say you to a teacher, with respect?','शिक्षक को आदर से क्या कहेंगे?','ఉపాధ్యాయుని గౌరవంగా ఏమని పిలుస్తాం?'], o: ['आप','तू','वह'] }, { q: ['Fill the gap: I am a student.','खाली जगह भरो।','ఖాళీని పూరించండి: నేను విద్యార్థిని.'], show: '___ छात्र हूँ।', o: ['मैं','वह','तुम'] }] },
{ id: 'ling', pic: '🧒', title: ['Boy words and girl words','लिंग','లింగాలు'], slides: [
  { t: ['Every Hindi noun is he or she','पुल्लिंग और स्त्रीलिंग','పుంలింగం, స్త్రీలింగం'], b: ['In Hindi even a chair is a she and a house is a he! Words ending in aa are often he, and words ending in ee are often she.','आ से खत्म होने वाले शब्द अक्सर पुल्लिंग, और ई से खत्म होने वाले अक्सर स्त्रीलिंग होते हैं।','హిందీలో కుర్చీ కూడా స్త్రీలింగమే! ఆ తో ముగిసేవి తరచుగా పుంలింగం, ఈ తో ముగిసేవి తరచుగా స్త్రీలింగం.'], eg: 'लड़का|boy|पुल्लिंग|అబ్బాయి|👦\nलड़की|girl|स्त्रीलिंग|అమ్మాయి|👧\nघोड़ा, घोड़ी|horse, mare|नर, मादा|గుర్రం, ఆడ గుర్రం|🐎' }],
  sorts: [{ q: ['He word or she word?','पुल्लिंग या स्त्रीलिंग?','పుంలింగమా? స్త్రీలింగమా?'], bins: ['पुल्लिंग','स्त्रीलिंग'], items: ['राजा|पिता|दादा','रानी|माता|दादी'] }],
  quiz: [{ q: ['The girl sings. Choose the right ending.','सही शब्द चुनो।','సరైన పదం ఎంచుకోండి.'], show: 'लड़की गाना ___', o: ['गाती है','गाता है','गाते हैं'] }] },
{ id: 'vachan', pic: '🍎', title: ['One and many','वचन','వచనాలు'], slides: [
  { t: ['One becomes many','एकवचन और बहुवचन','ఏకవచనం, బహువచనం'], b: ['The ending changes when there is more than one.','एक से ज़्यादा होने पर शब्द का अंत बदलता है।','ఒకటి కంటే ఎక్కువ ఉంటే పదం చివర మారుతుంది.'], eg: 'केला → केले|banana, bananas|एक, अनेक|అరటిపండు, అరటిపండ్లు|🍌\nकिताब → किताबें|book, books|एक, अनेक|పుస్తకం, పుస్తకాలు|📖\nतितली → तितलियाँ|butterfly, butterflies|एक, अनेक|సీతాకోకచిలుక, సీతాకోకచిలుకలు|🦋' }],
  quiz: [{ q: ['Make it many!','बहुवचन बनाओ!','బహువచనం చేయండి!'], show: 'बच्चा', o: ['बच्चे','बच्ची','बच्चियाँ'] }, { q: ['Make it many!','बहुवचन बनाओ!','బహువచనం చేయండి!'], show: 'लड़की', o: ['लड़कियाँ','लड़के','लड़का'] }] },
{ id: 'visheshan', pic: '🎨', title: ['Words that describe','विशेषण','విశేషణాలు'], slides: [
  { t: ['Visheshan paints a picture','विशेषण','విశేషణం'], b: ['Visheshan tells us how something is.','विशेषण बताता है कि चीज़ कैसी है।','వస్తువు ఎలా ఉందో తెలిపేది విశేషణం.'], eg: 'मीठा आम|sweet mango|मीठा आम|తియ్యని మామిడి|🥭\nलाल फूल|red flower|लाल फूल|ఎర్రని పువ్వు|🌺\nठंडा पानी|cold water|ठंडा पानी|చల్లని నీరు|💧' }],
  quiz: [{ q: ['Find the describing word.','विशेषण ढूँढो।','విశేషణం ఏది?'], show: 'बड़ा हाथी', o: ['बड़ा','हाथी'] }, { q: ['Find the opposite.','विलोम ढूँढो।','వ్యతిరేక పదం ఏది?'], show: 'दिन', o: ['रात','सुबह','सूरज'] }] },
{ id: 'kriya', pic: '🏃', title: ['Action words and time','क्रिया और काल','క్రియ, కాలం'], slides: [
  { t: ['Past, present, future','भूत, वर्तमान, भविष्य','భూత, వర్తమాన, భవిష్యత్'], b: ['Kriya is the action. Kaal is the time when it happens.','काम को क्रिया और समय को काल कहते हैं।','పనిని క్రియ, సమయాన్ని కాలం అంటారు.'], eg: 'मैंने खाया|I ate|भूतकाल|నేను తిన్నాను|⏪\nमैं खाता हूँ|I eat|वर्तमान काल|నేను తింటాను|▶️\nमैं खाऊँगा|I will eat|भविष्यत् काल|నేను తినబోతాను|⏩' }],
  sorts: [{ q: ['Past or future?','भूत या भविष्य?','భూతమా? భవిష్యత్తా?'], bins: ['भूतकाल','भविष्यत् काल'], items: ['वह गया|हम खेले','वह जाएगा|हम खेलेंगे'] }],
  quiz: [{ q: ['Which one will happen tomorrow?','कल क्या होगा?','రేపు జరిగేది ఏది?'], o: ['बारिश होगी','बारिश हुई','बारिश हो रही है'] }],
  build: [{ w: 'राम स्कूल जाता है', m: ['Ram goes to school','राम स्कूल जाता है','రామ్ బడికి వెళ్తాడు'] }, { w: 'चिड़िया पेड़ पर बैठी है', m: ['The bird is sitting on the tree','चिड़िया पेड़ पर बैठी है','పక్షి చెట్టు మీద కూర్చుంది'] }] },
{ id: 'viram', pic: '🚦', title: ['Stops and questions','विराम चिह्न','విరామ చిహ్నాలు'], slides: [
  { t: ['The standing line','खड़ी पाई','నిలువు గీత'], b: ['Hindi sentences end with a standing line, called poorna viram.','हिंदी वाक्य पूर्ण विराम, यानी खड़ी रेखा पर खत्म होता है।','హిందీ వాక్యం నిలువు గీతతో ముగుస్తుంది. దాన్ని పూర్ణ విరామ్ అంటారు.'], eg: 'मैं घर जा रहा हूँ।|telling|पूर्ण विराम|నేను ఇంటికి వెళ్తున్నాను.\nतुम कहाँ हो?|asking|प्रश्न चिह्न|నువ్వు ఎక్కడ ఉన్నావు?\nवाह! कितना सुंदर!|wonder|विस्मय चिह्न|ఆహా! ఎంత అందం!' }],
  quiz: [{ q: ['Which mark ends a Hindi telling sentence?','सीधे वाक्य के अंत में क्या आता है?','సాధారణ హిందీ వాక్యం చివర ఏమి వస్తుంది?'], show: 'यह मेरा घर है', o: ['।','?','!'] }] },
] };
