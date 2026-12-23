import type { Hot, Lang, Lesson, Line, Opt, Step, T3 } from '../core/types';
import { at } from '../core/types';

const kit = (m: Lang) => {
  const l = (t: T3): Line => [m, at(t, m)];
  const sim = (id: string, ask: T3, hots: string, wow: T3): Step => ({ k: 'sim', id, ask: [l(ask)], wow: l(wow),
    hots: hots.trim().split('\n').map((r): Hot => { const c = r.split('|').map(s => s.trim()); const i = ['en', 'hi', 'te'].indexOf(m); return { k: c[0], pic: c[1], label: c[2 + i], say: c[5 + i] }; }) });
  const opt = (o: string | T3): Opt => typeof o === 'string' ? (/^\p{Extended_Pictographic}/u.test(o) ? { pic: o } : { t: o }) : { t: at(o, m), L: m };
  const q = (ask: T3, o: (string | T3)[], why?: T3): Step => ({ k: 'pick', ask: [l(ask)], opts: o.map(opt), a: 0, why: why && l(why) });
  const sort = (ask: T3, bins: [string, T3][], items: string[][]): Step => ({ k: 'sort', ask: [l(ask)], bins: bins.map(([pic, t]) => ({ pic, t: at(t, m), L: m })), items: items.flatMap((g, bin) => g.map(pic => ({ pic, bin }))) });
  const L = (id: string, pic: string, title: T3, steps: Step[]): Lesson => ({ id, pic, title: at(title, m), steps });
  return { sim, q, sort, L };
};

export function science(m: Lang): Lesson[] {
  const { sim, q, sort, L } = kit(m);
  return [
  L('solar', '🪐', ['Our solar system', 'हमारा सौरमंडल', 'మన సౌర కుటుంబం'], [
    sim('solar', ['Let us fly through space! Touch the planets.', 'चलो अंतरिक्ष में उड़ें! ग्रहों को छुओ।', 'రా, అంతరిక్షంలో ఎగురుదాం! గ్రహాలను తాకు.'], `
sun|☀️|Sun|सूर्य|సూర్యుడు|The Sun is a giant star. More than one million Earths could fit inside it!|सूर्य एक विशाल तारा है। इसमें दस लाख से ज़्यादा पृथ्वियाँ समा सकती हैं!|సూర్యుడు ఒక పెద్ద నక్షత్రం. అందులో పది లక్షల కంటే ఎక్కువ భూములు పడతాయి!
mercury|🌑|Mercury|बुध|బుధుడు|Mercury is the smallest planet, and the closest to the Sun.|बुध सबसे छोटा ग्रह है और सूर्य के सबसे पास है।|బుధుడు అతి చిన్న గ్రహం, సూర్యునికి అతి దగ్గర.
venus|🟠|Venus|शुक्र|శుక్రుడు|Venus is the hottest planet. Its thick clouds trap the heat.|शुक्र सबसे गरम ग्रह है। इसके घने बादल गर्मी रोक लेते हैं।|శుక్రుడు అత్యంత వేడి గ్రహం. దట్టమైన మేఘాలు వేడిని బంధిస్తాయి.
earth|🌍|Earth|पृथ्वी|భూమి|Earth is our home. It is the only planet we know that has life.|पृथ्वी हमारा घर है। जीवन सिर्फ़ यहीं मिला है।|భూమి మన ఇల్లు. జీవం ఉందని మనకు తెలిసిన ఒకే ఒక గ్రహం.
mars|🔴|Mars|मंगल|అంగారకుడు|Mars is the red planet. India sent a spacecraft there called Mangalyaan!|मंगल लाल ग्रह है। भारत ने वहाँ मंगलयान भेजा था!|అంగారకుడు ఎర్రని గ్రహం. భారతదేశం అక్కడికి మంగళయాన్ పంపింది!
jupiter|🟤|Jupiter|बृहस्पति|గురుడు|Jupiter is the biggest planet. Its red spot is a giant storm!|बृहस्पति सबसे बड़ा ग्रह है। इसका लाल धब्बा एक विशाल तूफ़ान है!|గురుడు అతి పెద్ద గ్రహం. దాని మీది ఎర్ర మచ్చ ఒక పెద్ద తుఫాను!
saturn|🪐|Saturn|शनि|శని|Saturn wears beautiful rings made of ice and rock.|शनि के सुंदर छल्ले बर्फ़ और पत्थर से बने हैं।|శని గ్రహానికి మంచు, రాళ్ళతో చేసిన అందమైన వలయాలు ఉన్నాయి.
uranus|🔵|Uranus|अरुण|యురేనస్|Uranus spins lying on its side, like a rolling ball.|अरुण ग्रह करवट लेकर घूमता है, लुढ़कती गेंद की तरह।|యురేనస్ పక్కకు వాలి, దొర్లే బంతిలా తిరుగుతుంది.
neptune|🔵|Neptune|वरुण|నెప్ట్యూన్|Neptune is far away, cold and very, very windy.|वरुण बहुत दूर, ठंडा और तेज़ हवाओं वाला ग्रह है।|నెప్ట్యూన్ చాలా దూరంగా, చల్లగా, తీవ్రమైన గాలులతో ఉంటుంది.`, ['You are a space explorer now! Eight planets go round our Sun.', 'अब तुम अंतरिक्ष यात्री हो! आठ ग्रह सूर्य के चारों ओर घूमते हैं।', 'నువ్వు ఇప్పుడు అంతరిక్ష యాత్రికుడివి! ఎనిమిది గ్రహాలు సూర్యుని చుట్టూ తిరుగుతాయి.']),
    q(['Which planet is our home?', 'हमारा घर कौन सा ग्रह है?', 'మన ఇల్లు ఏ గ్రహం?'], ['🌍', '🪐', '🌑']),
    q(['Which planet has big, beautiful rings?', 'सुंदर छल्लों वाला ग्रह कौन सा है?', 'అందమైన వలయాలున్న గ్రహం ఏది?'], [['Saturn', 'शनि', 'శని'], ['Mars', 'मंगल', 'అంగారకుడు'], ['Mercury', 'बुध', 'బుధుడు']]),
    q(['What is the Sun?', 'सूर्य क्या है?', 'సూర్యుడు ఏమిటి?'], [['a star', 'एक तारा', 'ఒక నక్షత్రం'], ['a planet', 'एक ग्रह', 'ఒక గ్రహం'], ['a lamp', 'एक दीया', 'ఒక దీపం']])]),
  L('day', '🌗', ['Day and night', 'दिन और रात', 'పగలు, రాత్రి'], [
    sim('daynight', ['Spin the Earth with your finger! Watch the light and the dark.', 'उँगली से पृथ्वी को घुमाओ! उजाला और अँधेरा देखो।', 'వేలితో భూమిని తిప్పు! వెలుగు, చీకటి చూడు.'], `
day|☀️|Day|दिन|పగలు|The side facing the Sun has day. Good morning!|जो हिस्सा सूर्य की ओर है, वहाँ दिन है। सुप्रभात!|సూర్యుని వైపు ఉన్న భాగంలో పగలు. శుభోదయం!
night|🌙|Night|रात|రాత్రి|The side turned away from the Sun has night. Sweet dreams!|जो हिस्सा सूर्य से दूर है, वहाँ रात है। मीठे सपने!|సూర్యునికి అవతలి వైపు రాత్రి. తియ్యని కలలు!
spin|🔄|Spin|घूमना|భ్రమణం|The Earth takes 24 hours to spin round once. That makes one whole day.|पृथ्वी एक बार घूमने में 24 घंटे लेती है। यही एक पूरा दिन है।|భూమి తన చుట్టూ తాను తిరగడానికి 24 గంటలు పడుతుంది. అదే ఒక రోజు.`, ['The Sun does not go to sleep. It is our Earth that turns!', 'सूरज सोने नहीं जाता। हमारी पृथ्वी घूमती है!', 'సూర్యుడు నిద్రపోడు. మన భూమే తిరుగుతుంది!']),
    q(['Why do we have day and night?', 'दिन और रात क्यों होते हैं?', 'పగలు, రాత్రి ఎందుకు వస్తాయి?'], [['Earth spins', 'पृथ्वी घूमती है', 'భూమి తిరుగుతుంది'], ['The Sun sleeps', 'सूरज सोता है', 'సూర్యుడు నిద్రపోతాడు'], ['Clouds hide it', 'बादल ढक लेते हैं', 'మేఘాలు కప్పేస్తాయి']]),
    sort(['When do we see them best?', 'ये कब दिखते हैं?', 'ఇవి ఎప్పుడు బాగా కనిపిస్తాయి?'], [['☀️', ['Day', 'दिन', 'పగలు']], ['🌙', ['Night', 'रात', 'రాత్రి']]], [['🌈', '🦋', '🌻'], ['⭐', '🦉', '🌕']])]),
  L('states', '🧊', ['Ice, water, steam', 'बर्फ़, पानी, भाप', 'మంచు, నీరు, ఆవిరి'], [
    sim('states', ['Make it colder or hotter, and watch the tiny bits dance!', 'इसे ठंडा या गरम करो और नन्हे कणों का नाच देखो!', 'చల్లగా లేదా వేడిగా చేయి, చిట్టి కణాల నాట్యం చూడు!'], `
solid|🧊|Ice, a solid|बर्फ़, ठोस|మంచు, ఘనం|In a solid, the tiny bits hold hands tightly. They only wiggle.|ठोस में नन्हे कण कसकर हाथ पकड़ते हैं। वे बस हिलते हैं।|ఘన పదార్థంలో కణాలు గట్టిగా చేతులు పట్టుకుంటాయి. కొద్దిగా కదులుతాయి.
liquid|💧|Water, a liquid|पानी, द्रव|నీరు, ద్రవం|In a liquid, the tiny bits slide past each other, so water flows.|द्रव में कण एक दूसरे पर फिसलते हैं, इसलिए पानी बहता है।|ద్రవంలో కణాలు ఒకదానిపై ఒకటి జారుతాయి. అందుకే నీరు ప్రవహిస్తుంది.
gas|♨️|Steam, a gas|भाप, गैस|ఆవిరి, వాయువు|In a gas, the tiny bits zoom about freely, everywhere!|गैस में कण आज़ादी से हर तरफ़ उड़ते हैं!|వాయువులో కణాలు స్వేచ్ఛగా అన్ని వైపులా ఎగురుతాయి!`, ['Ice, water and steam are all the same thing: water!', 'बर्फ़, पानी और भाप, तीनों एक ही चीज़ हैं: पानी!', 'మంచు, నీరు, ఆవిరి అన్నీ ఒకటే: నీరు!']),
    q(['What happens to ice in the sun?', 'धूप में बर्फ़ का क्या होता है?', 'ఎండలో మంచు ఏమవుతుంది?'], [['It melts', 'पिघलती है', 'కరుగుతుంది'], ['It grows', 'बढ़ती है', 'పెరుగుతుంది'], ['It flies', 'उड़ती है', 'ఎగురుతుంది']]),
    sort(['Solid or liquid?', 'ठोस या द्रव?', 'ఘనమా? ద్రవమా?'], [['🧊', ['Solid', 'ठोस', 'ఘనం']], ['💧', ['Liquid', 'द्रव', 'ద్రవం']]], [['🪨', '🔑', '🥄'], ['🥛', '🍯', '🧃']])]),
  L('cycle', '🌧️', ['The journey of a raindrop', 'बूँद की यात्रा', 'వాన చినుకు ప్రయాణం'], [
    sim('water', ['Follow the raindrop! Touch each step in order.', 'बूँद के साथ चलो! हर पड़ाव को छुओ।', 'వాన చినుకుతో ప్రయాణించు! ఒక్కో దశను తాకు.'], `
heat|☀️|The Sun warms|सूरज की गर्मी|సూర్యుని వేడి|The Sun warms the sea, and water rises up as invisible vapour.|सूरज समुद्र को गरम करता है और पानी भाप बनकर ऊपर उठता है।|సూర్యుడు సముద్రాన్ని వేడి చేస్తాడు. నీరు ఆవిరై పైకి వెళ్తుంది.
cloud|☁️|Clouds form|बादल बनते हैं|మేఘాలు|High up it is cold. The vapour turns into tiny drops and makes a cloud.|ऊपर ठंड है। भाप नन्ही बूँदें बनकर बादल बन जाती है।|పైన చల్లగా ఉంటుంది. ఆవిరి చిన్న చినుకులై మేఘంగా మారుతుంది.
rain|🌧️|It rains|बारिश|వర్షం|The drops grow heavy, and down comes the rain!|बूँदें भारी हो जाती हैं और बारिश होती है!|చినుకులు బరువెక్కి, వర్షం కురుస్తుంది!
river|🏞️|Back to the sea|फिर समुद्र में|మళ్ళీ సముద్రంలోకి|Rivers carry the water back to the sea, and the journey begins again.|नदियाँ पानी को समुद्र तक ले जाती हैं और यात्रा फिर शुरू होती है।|నదులు నీటిని సముద్రానికి చేరుస్తాయి. ప్రయాణం మళ్ళీ మొదలవుతుంది.`, ['The water you drink today is very, very old. Dinosaurs may have drunk it too!', 'आज जो पानी तुम पीते हो, वह बहुत पुराना है। शायद डायनासोर ने भी उसे पिया हो!', 'నువ్వు ఈ రోజు తాగే నీరు చాలా పాతది. డైనోసార్లు కూడా తాగి ఉండవచ్చు!']),
    q(['What are clouds made of?', 'बादल किससे बने हैं?', 'మేఘాలు దేనితో తయారవుతాయి?'], [['tiny water drops', 'पानी की नन्ही बूँदें', 'చిన్న నీటి చినుకులు'], ['cotton', 'रुई', 'పత్తి'], ['smoke', 'धुआँ', 'పొగ']]),
    q(['How can we save water?', 'पानी कैसे बचाएँ?', 'నీటిని ఎలా కాపాడాలి?'], [['Close the tap', 'नल बंद करें', 'కుళాయి కట్టేయాలి'], ['Leave it running', 'नल खुला छोड़ें', 'కుళాయి తెరిచి ఉంచాలి'], ['Throw it away', 'पानी फेंक दें', 'నీరు పారబోయాలి']])]),
  L('float', '🛶', ['Float or sink?', 'तैरेगा या डूबेगा?', 'తేలుతుందా? మునుగుతుందా?'], [
    sim('floats', ['Guess first, then drop each thing in the water. Splash!', 'पहले सोचो, फिर हर चीज़ पानी में डालो। छपाक!', 'ముందు ఊహించు, తర్వాత నీటిలో వేయి. బుడుంగ్!'], `
boat|🛶|Boat|नाव|పడవ|It floats! A boat is hollow and full of air, so the water holds it up.|यह तैरती है! नाव खोखली है और हवा से भरी है।|తేలుతుంది! పడవ బోలుగా, గాలితో నిండి ఉంటుంది.
stone|🪨|Stone|पत्थर|రాయి|It sinks! Stone is heavy for its size.|यह डूब गया! पत्थर अपने आकार के हिसाब से भारी है।|మునిగిపోయింది! రాయి దాని పరిమాణానికి బరువైనది.
log|🪵|Wood|लकड़ी|చెక్క|It floats! Wood is lighter than the same amount of water.|यह तैरती है! लकड़ी उतने ही पानी से हल्की है।|తేలుతుంది! చెక్క అంతే నీటి కంటే తేలిక.
key|🔑|Key|चाबी|తాళంచెవి|It sinks! Metal is heavy for its size.|यह डूब गई! धातु अपने आकार के हिसाब से भारी है।|మునిగిపోయింది! లోహం దాని పరిమాణానికి బరువైనది.
ball|🏐|Ball|गेंद|బంతి|It floats! The ball is full of air.|यह तैरती है! गेंद हवा से भरी है।|తేలుతుంది! బంతి నిండా గాలి ఉంది.
orange|🍊|Orange|संतरा|నారింజ|It floats! Its peel is full of tiny air pockets.|यह तैरता है! इसके छिलके में हवा की थैलियाँ हैं।|తేలుతుంది! దాని తొక్కలో చిన్న గాలి సంచులు ఉన్నాయి.`, ['Things that are light for their size float. Try it in a bucket at home!', 'जो चीज़ें अपने आकार के लिए हल्की हैं, वे तैरती हैं। घर पर बाल्टी में करके देखो!', 'పరిమాణానికి తేలికైనవి తేలుతాయి. ఇంట్లో బకెట్లో ప్రయత్నించు!']),
    sort(['Will it float or sink?', 'तैरेगा या डूबेगा?', 'తేలుతుందా? మునుగుతుందా?'], [['🎈', ['Floats', 'तैरेगा', 'తేలుతుంది']], ['⚓', ['Sinks', 'डूबेगा', 'మునుగుతుంది']]], [['🍃', '🪵', '🦆'], ['🪨', '🔨', '🪙']])]),
  L('magnet', '🧲', ['Magnet power', 'चुंबक की ताकत', 'అయస్కాంత శక్తి'], [
    sim('magnet', ['Which things will jump to the magnet? Touch and test!', 'कौन सी चीज़ें चुंबक की ओर कूदेंगी? छूकर देखो!', 'ఏ వస్తువులు అయస్కాంతం వైపు దూకుతాయి? తాకి చూడు!'], `
nail|🔩|Iron bolt|लोहे का पेंच|ఇనుప బోల్టు|Snap! The magnet pulls iron.|चट! चुंबक लोहे को खींचता है।|టక్! అయస్కాంతం ఇనుమును లాగుతుంది.
clip|🔧|Steel spanner|स्टील का पाना|స్టీలు స్పానర్|Snap! Steel has iron in it.|चट! स्टील में लोहा होता है।|టక్! స్టీలులో ఇనుము ఉంటుంది.
pencil|✏️|Pencil|पेंसिल|పెన్సిల్|No pull. Wood is not magnetic.|नहीं खिंचा। लकड़ी चुंबकीय नहीं है।|లాగలేదు. చెక్కకు అయస్కాంతం అంటుకోదు.
leaf|🍃|Leaf|पत्ता|ఆకు|No pull. Leaves are not magnetic.|नहीं खिंचा। पत्ते चुंबकीय नहीं होते।|లాగలేదు. ఆకులు అయస్కాంతానికి అంటుకోవు.
pin|🧷|Safety pin|सेफ़्टी पिन|పిన్నీసు|Snap! Steel pins love magnets.|चट! स्टील की पिन चुंबक से चिपकती है।|టక్! స్టీలు పిన్నీసు అంటుకుంటుంది.
sock|🧦|Sock|मोज़ा|సాక్సు|No pull. Cloth is not magnetic.|नहीं खिंचा। कपड़ा चुंबकीय नहीं है।|లాగలేదు. బట్టకు అయస్కాంతం అంటుకోదు.`, ['Our whole Earth is a giant magnet. That is how a compass finds north!', 'हमारी पूरी पृथ्वी एक विशाल चुंबक है। इसी से कंपास उत्तर दिशा बताता है!', 'మన భూమి మొత్తం ఒక పెద్ద అయస్కాంతం. అందుకే దిక్సూచి ఉత్తరాన్ని చూపిస్తుంది!']),
    q(['Which one will stick to a magnet?', 'चुंबक से क्या चिपकेगा?', 'అయస్కాంతానికి ఏది అంటుకుంటుంది?'], ['🔧', '🍌', '📖']),
    q(['What do magnets pull?', 'चुंबक किसे खींचता है?', 'అయస్కాంతం దేన్ని లాగుతుంది?'], [['iron', 'लोहा', 'ఇనుము'], ['wood', 'लकड़ी', 'చెక్క'], ['cloth', 'कपड़ा', 'బట్ట']])]),
  L('circuit', '💡', ['Light the bulb', 'बल्ब जलाओ', 'బల్బు వెలిగించు'], [
    sim('circuit', ['Join every part to make a loop, and light up the bulb!', 'हर हिस्सा जोड़कर घेरा बनाओ और बल्ब जलाओ!', 'ప్రతి భాగాన్ని కలిపి వలయం చేసి, బల్బు వెలిగించు!'], `
battery|🔋|Battery|बैटरी|బ్యాటరీ|The battery pushes electricity around, like a pump.|बैटरी पंप की तरह बिजली को आगे धकेलती है।|బ్యాటరీ పంపులా విద్యుత్తును ముందుకు తోస్తుంది.
wire|➰|Wire|तार|తీగ|Wires are roads for electricity.|तार बिजली की सड़कें हैं।|తీగలు విద్యుత్తుకు దారులు.
bulb|💡|Bulb|बल्ब|బల్బు|The bulb turns electricity into light.|बल्ब बिजली को रोशनी में बदलता है।|బల్బు విద్యుత్తును వెలుగుగా మారుస్తుంది.
switch|🔘|Switch|स्विच|స్విచ్|Click! The loop is closed, and the bulb glows!|क्लिक! घेरा पूरा हुआ और बल्ब जल उठा!|క్లిక్! వలయం పూర్తయింది, బల్బు వెలిగింది!`, ['Never touch a wall socket. That electricity is very strong. Ask a grown-up!', 'दीवार के सॉकेट को कभी मत छूना। वह बिजली बहुत तेज़ है। बड़ों से कहो!', 'గోడలోని సాకెట్‌ను ఎప్పుడూ తాకకు. ఆ విద్యుత్తు చాలా ప్రమాదం. పెద్దవారిని అడుగు!']),
    q(['What happens if the loop is broken?', 'घेरा टूट जाए तो क्या होगा?', 'వలయం తెగితే ఏమవుతుంది?'], [['The bulb goes off', 'बल्ब बुझ जाएगा', 'బల్బు ఆరిపోతుంది'], ['It gets brighter', 'और तेज़ जलेगा', 'ఇంకా వెలుగుతుంది'], ['It sings', 'वह गाएगा', 'అది పాడుతుంది']])]),
  L('mix', '🎨', ['Mixing colours', 'रंगों का मेल', 'రంగుల కలయిక'], [
    sim('mix', ['Pour two paints together. What new colour appears?', 'दो रंग मिलाओ। कौन सा नया रंग बना?', 'రెండు రంగులు కలుపు. ఏ కొత్త రంగు వస్తుంది?'], `
ry|🟠|Red and yellow|लाल और पीला|ఎరుపు, పసుపు|Red and yellow make orange!|लाल और पीला मिलकर नारंगी!|ఎరుపు, పసుపు కలిస్తే నారింజ!
yb|🟢|Yellow and blue|पीला और नीला|పసుపు, నీలం|Yellow and blue make green!|पीला और नीला मिलकर हरा!|పసుపు, నీలం కలిస్తే ఆకుపచ్చ!
rb|🟣|Red and blue|लाल और नीला|ఎరుపు, నీలం|Red and blue make purple!|लाल और नीला मिलकर बैंगनी!|ఎరుపు, నీలం కలిస్తే ఊదా!`, ['Sunlight hides all the colours. A rainbow lets them out!', 'सूरज की रोशनी में सारे रंग छिपे हैं। इंद्रधनुष उन्हें बाहर लाता है!', 'సూర్యకాంతిలో అన్ని రంగులూ దాగి ఉన్నాయి. ఇంద్రధనుస్సు వాటిని బయటికి తెస్తుంది!']),
    q(['Which two make green?', 'हरा किनसे बनता है?', 'ఆకుపచ్చ ఎలా వస్తుంది?'], [['yellow and blue', 'पीला और नीला', 'పసుపు, నీలం'], ['red and yellow', 'लाल और पीला', 'ఎరుపు, పసుపు'], ['red and blue', 'लाल और नीला', 'ఎరుపు, నీలం']]),
    q(['How many colours do we count in a rainbow?', 'इंद्रधनुष में कितने रंग गिनते हैं?', 'ఇంద్రధనుస్సులో ఎన్ని రంగులు?'], ['7', '3', '10'])]),
  L('sound', '🥁', ['How sound wiggles', 'ध्वनि कैसे हिलती है', 'శబ్దం ఎలా కదులుతుంది'], [
    sim('sound', ['Touch the strings. Can you see the sound?', 'तारों को छुओ। क्या ध्वनि दिखती है?', 'తీగలను తాకు. శబ్దం కనిపిస్తోందా?'], `
low|🐘|Low sound|भारी ध्वनि|తక్కువ స్థాయి|A long string wiggles slowly and makes a low sound.|लंबा तार धीरे हिलता है और भारी ध्वनि बनाता है।|పొడవైన తీగ నెమ్మదిగా కదిలి మంద్ర శబ్దం చేస్తుంది.
mid|🐐|Middle sound|बीच की ध्वनि|మధ్య స్థాయి|A shorter string wiggles faster.|छोटा तार तेज़ हिलता है।|చిన్న తీగ వేగంగా కదులుతుంది.
high|🐦|High sound|पतली ध्वनि|ఎక్కువ స్థాయి|The shortest string wiggles fastest and makes a high sound.|सबसे छोटा तार सबसे तेज़ हिलता है और पतली ध्वनि बनाता है।|అతి చిన్న తీగ అత్యంత వేగంగా కదిలి హెచ్చు శబ్దం చేస్తుంది.`, ['Put your hand on your throat and hum. You can feel your own voice wiggle!', 'गले पर हाथ रखकर गुनगुनाओ। अपनी आवाज़ का कंपन महसूस करो!', 'గొంతు మీద చెయ్యి పెట్టి హమ్ చేయి. నీ గొంతు కంపనం తెలుస్తుంది!']),
    q(['What makes a sound?', 'ध्वनि कैसे बनती है?', 'శబ్దం ఎలా వస్తుంది?'], [['wiggling', 'कंपन से', 'కంపనం వల్ల'], ['sleeping', 'सोने से', 'నిద్ర వల్ల'], ['colour', 'रंग से', 'రంగు వల్ల']]),
    q(['Who makes the highest, thinnest sound?', 'सबसे पतली आवाज़ किसकी है?', 'అన్నిటికంటే సన్నని శబ్దం ఎవరిది?'], ['🐦', '🐘', '🦁'])]),
  L('gravity', '🚀', ['Jump on the Moon', 'चाँद पर छलाँग', 'చంద్రునిపై గెంతు'], [
    sim('gravity', ['Jump on three worlds! Where do you jump the highest?', 'तीन दुनियाओं पर कूदो! सबसे ऊँचा कहाँ?', 'మూడు లోకాలపై గెంతు! ఎక్కడ ఎక్కువ ఎత్తు గెంతగలవు?'], `
earth|🌍|Earth|पृथ्वी|భూమి|Earth pulls you down. This pull is called gravity.|पृथ्वी तुम्हें नीचे खींचती है। इसे गुरुत्वाकर्षण कहते हैं।|భూమి నిన్ను కిందికి లాగుతుంది. దీన్నే గురుత్వాకర్షణ అంటారు.
moon|🌕|Moon|चाँद|చంద్రుడు|Wheee! The Moon pulls six times less, so you jump six times higher!|वाह! चाँद छह गुना कम खींचता है, इसलिए तुम छह गुना ऊँचा कूदते हो!|యాహూ! చంద్రుని లాగుడు ఆరు రెట్లు తక్కువ. అందుకే ఆరు రెట్లు ఎత్తు గెంతుతావు!
jupiter|🟠|Jupiter|बृहस्पति|గురుడు|Oof! Jupiter pulls very hard. You can hardly jump at all.|उफ़! बृहस्पति बहुत ज़ोर से खींचता है। कूदना मुश्किल है।|అబ్బా! గురుడు చాలా గట్టిగా లాగుతాడు. గెంతడమే కష్టం.`, ['In 2023, India’s Chandrayaan 3 landed near the south pole of the Moon!', 'सन 2023 में भारत का चंद्रयान 3 चाँद के दक्षिणी ध्रुव के पास उतरा!', '2023 లో భారతదేశ చంద్రయాన్ 3 చంద్రుని దక్షిణ ధ్రువం దగ్గర దిగింది!']),
    q(['What pulls a falling mango to the ground?', 'गिरते आम को ज़मीन की ओर क्या खींचता है?', 'రాలే మామిడి పండును నేల వైపు ఏది లాగుతుంది?'], [['gravity', 'गुरुत्वाकर्षण', 'గురుత్వాకర్షణ'], ['wind', 'हवा', 'గాలి'], ['a magnet', 'चुंबक', 'అయస్కాంతం']]),
    q(['Where can you jump the highest?', 'सबसे ऊँचा कहाँ कूद सकते हो?', 'ఎక్కడ ఎక్కువ ఎత్తు గెంతగలవు?'], ['🌕', '🌍'])]),
  ];
}

export function life(m: Lang): Lesson[] {
  const { sim, q, sort, L } = kit(m);
  return [
  L('alive', '🌱', ['Alive or not?', 'सजीव या निर्जीव?', 'సజీవమా? నిర్జీవమా?'], [
    sort(['Living things grow, eat and breathe. Is it living?', 'सजीव बढ़ते, खाते और साँस लेते हैं। क्या यह सजीव है?', 'సజీవులు పెరుగుతాయి, తింటాయి, ఊపిరి పీలుస్తాయి. ఇది సజీవమా?'], [['💚', ['Living', 'सजीव', 'సజీవం']], ['🪨', ['Not living', 'निर्जीव', 'నిర్జీవం']]], [['🐕', '🌳', '🐜'], ['🚗', '🪑', '🪨']]),
    q(['Which one is alive?', 'कौन सजीव है?', 'సజీవమైనది ఏది?'], ['🌻', '⚽', '🔑']),
    q(['A robot moves. Is it alive?', 'रोबोट चलता है। क्या वह सजीव है?', 'రోబో కదులుతుంది. అది సజీవమా?'], [['No, it cannot grow', 'नहीं, वह बढ़ता नहीं', 'కాదు, అది పెరగదు'], ['Yes, it moves', 'हाँ, वह चलता है', 'అవును, కదులుతుంది']])]),
  L('plant', '🌻', ['Grow a sunflower', 'सूरजमुखी उगाओ', 'పొద్దుతిరుగుడు పెంచు'], [
    sim('plant', ['Give the seed water, sun and air, and watch it grow!', 'बीज को पानी, धूप और हवा दो, और उसे बढ़ते देखो!', 'విత్తనానికి నీరు, ఎండ, గాలి ఇచ్చి, పెరగడం చూడు!'], `
water|💧|Water|पानी|నీరు|Roots drink water from the soil. Gulp gulp!|जड़ें मिट्टी से पानी पीती हैं। गट गट!|వేర్లు మట్టి నుండి నీరు తాగుతాయి. గట గట!
sun|☀️|Sunlight|धूप|ఎండ|Leaves use sunlight to cook food for the plant.|पत्ते धूप से पौधे का खाना बनाते हैं।|ఆకులు ఎండతో మొక్కకు ఆహారం తయారు చేస్తాయి.
air|💨|Air|हवा|గాలి|Leaves breathe in air through tiny holes.|पत्ते नन्हे छेदों से हवा लेते हैं।|ఆకులు చిన్న రంధ్రాల ద్వారా గాలి పీలుస్తాయి.
love|💚|Care and time|प्यार और समय|ప్రేమ, సమయం|Plants need care and patience, and then they bloom!|पौधों को प्यार और धैर्य चाहिए, फिर वे खिलते हैं!|మొక్కలకు ప్రేమ, ఓర్పు కావాలి. అప్పుడే పూస్తాయి!`, ['Plants give us the air we breathe. Thank a tree today!', 'पौधे हमें साँस लेने की हवा देते हैं। आज एक पेड़ को धन्यवाद कहो!', 'మొక్కలు మనం పీల్చే గాలినిస్తాయి. ఈ రోజు ఒక చెట్టుకు ధన్యవాదాలు చెప్పు!']),
    q(['Which part drinks water?', 'पानी कौन सा भाग पीता है?', 'నీరు తాగే భాగం ఏది?'], [['roots', 'जड़ें', 'వేర్లు'], ['flower', 'फूल', 'పువ్వు'], ['fruit', 'फल', 'పండు']]),
    q(['Where does the plant cook its food?', 'पौधा खाना कहाँ बनाता है?', 'మొక్క ఆహారం ఎక్కడ తయారు చేస్తుంది?'], [['in the leaves', 'पत्तों में', 'ఆకుల్లో'], ['in the roots', 'जड़ों में', 'వేర్లలో'], ['in the kitchen', 'रसोई में', 'వంటగదిలో']])]),
  L('fly', '🦋', ['How a butterfly is born', 'तितली कैसे बनती है', 'సీతాకోకచిలుక ఎలా పుడుతుంది'], [
    sim('butterfly', ['Something magical is going to happen. Touch the egg!', 'कुछ जादुई होने वाला है। अंडे को छुओ!', 'ఏదో మాయ జరగబోతోంది. గుడ్డును తాకు!'], `
egg|🥚|Egg|अंडा|గుడ్డు|A tiny egg sleeps on a leaf.|पत्ते पर एक नन्हा अंडा सोता है।|ఆకు మీద ఒక చిట్టి గుడ్డు నిద్రపోతోంది.
cat|🐛|Caterpillar|इल्ली|గొంగళి పురుగు|Out comes a caterpillar! It eats and eats and eats.|इल्ली निकली! वह खाती ही जाती है।|గొంగళి పురుగు వచ్చింది! అది తింటూనే ఉంటుంది.
pupa|🫘|Pupa|प्यूपा|ప్యూపా|It wraps itself up and rests. Inside, it is changing!|वह खुद को लपेटकर आराम करती है। अंदर बदलाव हो रहा है!|అది తనను తాను చుట్టుకుని విశ్రాంతి తీసుకుంటుంది. లోపల మార్పు జరుగుతోంది!
fly|🦋|Butterfly|तितली|సీతాకోకచిలుక|Out flies a beautiful butterfly!|एक सुंदर तितली उड़ चली!|అందమైన సీతాకోకచిలుక ఎగిరిపోయింది!`, ['A butterfly tastes with its feet!', 'तितली अपने पैरों से स्वाद लेती है!', 'సీతాకోకచిలుక కాళ్ళతో రుచి చూస్తుంది!']),
    q(['What comes out of the egg?', 'अंडे से क्या निकलता है?', 'గుడ్డు నుండి ఏమి వస్తుంది?'], ['🐛', '🦋', '🐥']),
    q(['What does the caterpillar become?', 'इल्ली क्या बनती है?', 'గొంగళి పురుగు ఏమవుతుంది?'], ['🦋', '🐍', '🐝'])]),
  L('organs', '🫀', ['Inside my body', 'मेरे शरीर के अंदर', 'నా శరీరం లోపల'], [
    sim('organs', ['Let us look inside! Touch each part.', 'चलो अंदर देखें! हर अंग को छुओ।', 'లోపల చూద్దాం! ప్రతి భాగాన్ని తాకు.'], `
brain|🧠|Brain|दिमाग|మెదడు|The brain is the captain. It thinks, dreams and remembers.|दिमाग कप्तान है। यह सोचता, सपने देखता और याद रखता है।|మెదడు కెప్టెన్. ఆలోచిస్తుంది, కలలు కంటుంది, గుర్తుంచుకుంటుంది.
heart|🫀|Heart|दिल|గుండె|Lub dub! Your heart is as big as your fist, and it never stops pumping blood.|धक धक! दिल तुम्हारी मुट्ठी जितना बड़ा है और खून पंप करता रहता है।|లబ్ డబ్! నీ గుండె నీ పిడికిలి అంత ఉంటుంది. ఆగకుండా రక్తాన్ని పంపుతుంది.
lungs|🫁|Lungs|फेफड़े|ఊపిరితిత్తులు|Breathe in, breathe out. Lungs are two balloons for air.|साँस अंदर, साँस बाहर। फेफड़े हवा के दो गुब्बारे हैं।|ఊపిరి పీల్చు, వదులు. ఊపిరితిత్తులు రెండు గాలి బుడగలు.
tummy|🍛|Stomach|पेट|కడుపు|The stomach mixes and mashes your food.|पेट खाने को मिलाता और पीसता है।|కడుపు ఆహారాన్ని కలిపి మెత్తగా చేస్తుంది.
bone|🦴|Bones|हड्डियाँ|ఎముకలు|Bones hold you up. A grown-up has 206 of them!|हड्डियाँ तुम्हें खड़ा रखती हैं। बड़ों में 206 होती हैं!|ఎముకలు నిన్ను నిలబెడతాయి. పెద్దవారికి 206 ఉంటాయి!
muscle|💪|Muscles|मांसपेशियाँ|కండరాలు|Muscles pull your bones, so you can run and jump.|मांसपेशियाँ हड्डियों को खींचती हैं, तभी तुम दौड़ते हो।|కండరాలు ఎముకలను లాగుతాయి. అందుకే నువ్వు పరుగెత్తగలవు.`, ['Put your hand on your chest. Can you feel your heart say hello?', 'अपनी छाती पर हाथ रखो। क्या दिल नमस्ते कह रहा है?', 'నీ ఛాతీ మీద చెయ్యి పెట్టు. నీ గుండె నమస్తే చెబుతోందా?']),
    q(['Which part pumps blood?', 'खून कौन पंप करता है?', 'రక్తాన్ని పంపేది ఏది?'], ['🫀', '🧠', '🦴']),
    q(['Which part helps you think?', 'सोचने में कौन मदद करता है?', 'ఆలోచించడానికి సహాయపడేది ఏది?'], ['🧠', '🫁', '💪']),
    q(['Which part fills with air?', 'हवा किसमें भरती है?', 'గాలితో నిండేది ఏది?'], ['🫁', '🦷', '🫀'])]),
  L('senses', '👃', ['My five superpowers', 'मेरी पाँच महाशक्तियाँ', 'నా ఐదు అద్భుత శక్తులు'], [
    sim('senses', ['You have five superpowers. Touch them!', 'तुम्हारे पास पाँच महाशक्तियाँ हैं। छुओ!', 'నీకు ఐదు అద్భుత శక్తులు ఉన్నాయి. తాకు!'], `
eye|👁️|Seeing|देखना|చూడడం|Eyes see colours, shapes and smiles.|आँखें रंग, आकार और मुस्कान देखती हैं।|కళ్ళు రంగులు, ఆకారాలు, చిరునవ్వులు చూస్తాయి.
ear|👂|Hearing|सुनना|వినడం|Ears hear music, rain and stories.|कान संगीत, बारिश और कहानियाँ सुनते हैं।|చెవులు సంగీతం, వాన, కథలు వింటాయి.
nose|👃|Smelling|सूँघना|వాసన చూడడం|The nose smells flowers and hot food.|नाक फूल और गरम खाना सूँघती है।|ముక్కు పూలు, వేడి ఆహారం వాసన చూస్తుంది.
tongue|👅|Tasting|चखना|రుచి చూడడం|The tongue tastes sweet, sour, salty and bitter.|जीभ मीठा, खट्टा, नमकीन और कड़वा चखती है।|నాలుక తీపి, పులుపు, ఉప్పు, చేదు రుచులు చూస్తుంది.
skin|✋|Touching|छूना|తాకడం|Skin feels hot, cold, soft and rough.|त्वचा गरम, ठंडा, नरम और खुरदरा महसूस करती है।|చర్మం వేడి, చలి, మెత్తదనం, గరుకుదనం తెలుసుకుంటుంది.`, ['Some people cannot see or hear, and they do amazing things with their other senses!', 'कुछ लोग देख या सुन नहीं सकते, और बाकी इंद्रियों से कमाल करते हैं!', 'కొందరు చూడలేరు లేదా వినలేరు. వారు మిగిలిన శక్తులతో అద్భుతాలు చేస్తారు!']),
    q(['What do you use to smell a flower?', 'फूल किससे सूँघते हैं?', 'పువ్వు వాసన దేనితో చూస్తాం?'], ['👃', '👂', '👁️']),
    q(['What tells you ice is cold?', 'बर्फ़ ठंडी है, यह कौन बताता है?', 'మంచు చల్లగా ఉందని ఏది చెబుతుంది?'], [['skin', 'त्वचा', 'చర్మం'], ['ears', 'कान', 'చెవులు'], ['nose', 'नाक', 'ముక్కు']])]),
  L('homes', '🏞️', ['Animal homes', 'जानवरों के घर', 'జంతువుల ఇళ్ళు'], [
    sort(['Take each animal home!', 'हर जानवर को घर पहुँचाओ!', 'ప్రతి జంతువును ఇంటికి చేర్చు!'], [['🌳', ['Forest', 'जंगल', 'అడవి']], ['🌊', ['Water', 'पानी', 'నీరు']], ['🏜️', ['Desert', 'रेगिस्तान', 'ఎడారి']]], [['🐅', '🐒'], ['🐟', '🐙'], ['🐫', '🦂']]),
    sort(['Who can fly and who cannot?', 'कौन उड़ सकता है, कौन नहीं?', 'ఎవరు ఎగరగలరు? ఎవరు ఎగరలేరు?'], [['🪽', ['Flies', 'उड़ता है', 'ఎగురుతుంది']], ['🐾', ['Cannot fly', 'नहीं उड़ता', 'ఎగరలేదు']]], [['🦜', '🦇', '🐝'], ['🐧', '🐘', '🐢']]),
    q(['A camel’s hump stores...?', 'ऊँट के कूबड़ में क्या जमा रहता है?', 'ఒంటె మూపురంలో ఏమి నిల్వ ఉంటుంది?'], [['fat', 'चरबी', 'కొవ్వు'], ['water', 'पानी', 'నీరు'], ['sand', 'रेत', 'ఇసుక']], ['It stores fat, not water! The fat gives the camel energy on long trips.', 'चरबी, पानी नहीं! यही लंबी यात्रा में ऊर्जा देती है।', 'కొవ్వు, నీరు కాదు! అదే దూర ప్రయాణంలో శక్తినిస్తుంది.'])]),
  L('chain', '🐍', ['Who eats whom?', 'कौन किसे खाता है?', 'ఎవరు ఎవరిని తింటారు?'], [
    sim('chain', ['Start from the Sun, and build the food chain!', 'सूरज से शुरू करो और भोजन श्रृंखला बनाओ!', 'సూర్యునితో మొదలుపెట్టి ఆహార గొలుసు తయారు చేయి!'], `
sun|☀️|Sun|सूरज|సూర్యుడు|All the energy begins with the Sun.|सारी ऊर्जा सूरज से शुरू होती है।|శక్తి అంతా సూర్యునితో మొదలవుతుంది.
grass|🌾|Grass|घास|గడ్డి|Grass makes food with sunlight.|घास धूप से खाना बनाती है।|గడ్డి ఎండతో ఆహారం తయారు చేస్తుంది.
hopper|🦗|Grasshopper|टिड्डा|మిడత|The grasshopper eats the grass.|टिड्डा घास खाता है।|మిడత గడ్డిని తింటుంది.
frog|🐸|Frog|मेंढक|కప్ప|The frog eats the grasshopper.|मेंढक टिड्डे को खाता है।|కప్ప మిడతను తింటుంది.
snake|🐍|Snake|साँप|పాము|The snake eats the frog.|साँप मेंढक को खाता है।|పాము కప్పను తింటుంది.
eagle|🦅|Eagle|चील|గద్ద|And the eagle eats the snake!|और चील साँप को खाती है!|గద్ద పామును తింటుంది!`, ['Every creature matters. If one link breaks, the whole chain shakes.', 'हर जीव ज़रूरी है। एक कड़ी टूटे तो पूरी श्रृंखला हिल जाती है।', 'ప్రతి ప్రాణీ ముఖ్యమే. ఒక లింకు తెగితే గొలుసంతా కదిలిపోతుంది.']),
    sort(['Plant eater or meat eater?', 'शाकाहारी या मांसाहारी?', 'శాకాహారా? మాంసాహారా?'], [['🌿', ['Eats plants', 'शाकाहारी', 'శాకాహారి']], ['🍖', ['Eats meat', 'मांसाहारी', 'మాంసాహారి']]], [['🐄', '🦌', '🐇'], ['🐅', '🦅', '🐊']])]),
  L('health', '🧼', ['Strong and healthy', 'स्वस्थ और मज़बूत', 'ఆరోగ్యంగా, బలంగా'], [
    sort(['Every day food, or only sometimes?', 'रोज़ का खाना या कभी-कभी?', 'రోజూ తినేదా? అప్పుడప్పుడా?'], [['💪', ['Every day', 'रोज़', 'రోజూ']], ['🎉', ['Sometimes', 'कभी-कभी', 'అప్పుడప్పుడు']]], [['🍌', '🥛', '🥕'], ['🍭', '🍟', '🥤']]),
    q(['When must we wash our hands?', 'हाथ कब धोने चाहिए?', 'చేతులు ఎప్పుడు కడుక్కోవాలి?'], [['before eating', 'खाने से पहले', 'తినే ముందు'], ['once a week', 'हफ़्ते में एक बार', 'వారానికి ఒకసారి'], ['never', 'कभी नहीं', 'ఎప్పుడూ వద్దు']], ['Wash with soap for 20 seconds, front, back and between the fingers!', '20 सेकंड साबुन से धोओ, आगे, पीछे और उँगलियों के बीच!', 'సబ్బుతో 20 సెకన్లు కడుగు, ముందు, వెనుక, వేళ్ళ మధ్య!']),
    q(['How many times a day should we brush our teeth?', 'दिन में कितनी बार दाँत साफ़ करें?', 'రోజుకు ఎన్నిసార్లు పళ్ళు తోముకోవాలి?'], ['2', '0', '10'], ['Two times: in the morning and before bed!', 'दो बार: सुबह और सोने से पहले!', 'రెండు సార్లు: ఉదయం, నిద్రపోయే ముందు!'])]),
  ];
}
