import type { LandId, T3 } from '../core/types';
export const LAND: Record<LandId, { name: T3; hello: T3; pic: string }> = {
  te: { pic: '🦚', name: ['Telugu','तेलुगु','తెలుగు'], hello: ['Telugu land! Every word here is as sweet as honey.','तेलुगु नगरी! यहाँ हर शब्द शहद जैसा मीठा है।','తెలుగు లోకం! ఇక్కడ ప్రతి మాటా తేనెలా తియ్యగా ఉంటుంది.'] },
  grammar: { pic: '🚂', name: ['Telugu Grammar','तेलुगु व्याकरण','తెలుగు వ్యాకరణం'], hello: ['All aboard the grammar train! Choo choo!','व्याकरण की रेल में बैठ जाओ! छुक छुक!','వ్యాకరణం రైలు ఎక్కండి! ఛుక్ ఛుక్!'] },
  hi: { pic: '🪁', name: ['Hindi','हिन्दी','హిందీ'], hello: ['Hindi land! Let us fly kites and learn new words.','हिन्दी नगरी! चलो पतंग उड़ाएँ और नए शब्द सीखें।','హిందీ లోకం! గాలిపటాలు ఎగరేస్తూ కొత్త పదాలు నేర్చుకుందాం.'] },
  en: { pic: '🎡', name: ['English','अंग्रेज़ी','ఇంగ్లీషు'], hello: ['English land! Tick tock, let us talk!','अंग्रेज़ी नगरी! टिक टॉक, चलो बातें करें!','ఇంగ్లీషు లోకం! టిక్ టాక్, మాట్లాడుకుందాం!'] },
  maths: { pic: '🧮', name: ['Maths','गणित','గణితం'], hello: ['Maths land! Numbers are toys here.','गणित नगरी! यहाँ संख्याएँ खिलौने हैं।','గణిత లోకం! ఇక్కడ సంఖ్యలే బొమ్మలు.'] },
  science: { pic: '🚀', name: ['Science','विज्ञान','సైన్స్'], hello: ['Science land! Three, two, one, blast off!','विज्ञान नगरी! तीन, दो, एक, उड़ान भरो!','సైన్స్ లోకం! మూడు, రెండు, ఒకటి, ఎగురు!'] },
  life: { pic: '🦋', name: ['Living World','जीव जगत','జీవ ప్రపంచం'], hello: ['The living world! Shh, can you hear the butterflies?','जीव जगत! श्श, क्या तितलियाँ सुनाई दीं?','జీవ ప్రపంచం! ష్, సీతాకోకచిలుకలు వినిపిస్తున్నాయా?'] },
  world: { pic: '🌍', name: ['Our World','हमारी दुनिया','మన ప్రపంచం'], hello: ['Our world! Let us meet people, places and brave heroes.','हमारी दुनिया! चलो लोगों, जगहों और वीरों से मिलें।','మన ప్రపంచం! మనుషులను, ప్రదేశాలను, వీరులను కలుద్దాం.'] },
  stories: { pic: '📖', name: ['Stories','कहानियाँ','కథలు'], hello: ['Story land! Come close. The curtain is opening.','कहानी नगरी! पास आओ। परदा खुल रहा है।','కథల లోకం! దగ్గరికి రా. తెర తెరుచుకుంటోంది.'] },
  heart: { pic: '💗', name: ['Good Heart','अच्छा दिल','మంచి మనసు'], hello: ['Good heart land! This is where real heroes are made.','अच्छे दिल की नगरी! असली हीरो यहीं बनते हैं।','మంచి మనసు లోకం! నిజమైన హీరోలు ఇక్కడే తయారవుతారు.'] },
};
/** Every spoken interface line. */
export const SAY = {
  intro1: ['Hello, my friend! I am Pip.','नमस्ते, मेरे दोस्त! मैं पिप हूँ।','హాయ్, నా చిట్టి నేస్తం! నా పేరు పిప్.'],
  klass: ['Which class are you in?','तुम किस कक्षा में हो?','నువ్వు ఏ తరగతిలో ఉన్నావు?'],
  start: ['Wonderful! Every lesson you finish brings a new animal friend home. Let us begin!','शानदार! हर पाठ के बाद एक नया जानवर दोस्त घर आएगा। चलो शुरू करें!','అద్భుతం! ప్రతి పాఠం పూర్తయితే ఒక కొత్త జంతు నేస్తం ఇంటికి వస్తుంది. మొదలుపెడదాం!'],
  friend: ['Look, a new friend has come home with you!','देखो, एक नया दोस्त तुम्हारे साथ घर आया!','చూడు, ఒక కొత్త నేస్తం నీతో ఇంటికి వచ్చింది!'],
  back: ['Hurray, you came back! Where shall we fly today?','वाह, तुम आ गए! आज हम कहाँ उड़ें?','హుర్రే, మళ్ళీ వచ్చావు! ఈ రోజు ఎక్కడికి ఎగురుదాం?'],
  end: ['You did it! You worked so hard.','तुमने कर दिखाया! तुमने बहुत मेहनत की।','సాధించావు! ఎంత బాగా కష్టపడ్డావు.'],
  rest: ['Let us rest our eyes. Look far away, stretch your wings, and drink some water!','चलो आँखों को आराम दें। दूर देखो, पंख फैलाओ और पानी पियो!','కళ్ళకు విశ్రాంతి ఇద్దాం. దూరంగా చూడు, రెక్కలు చాచు, నీళ్ళు తాగు!'],
  paint: ['Paint it with your finger!','उँगली से इसमें रंग भरो!','వేలితో రంగు వేయి!'],
  which: ['Which one is it?','यह कौन सा है?','అది ఏది?'],
  popit: ['Pop the balloons with','वे गुब्बारे फोड़ो जिन पर है','ఈ అక్షరం ఉన్న బుడగలు పేల్చు'],
  popword: ['Pop the balloons that show','वे गुब्बारे फोड़ो जिन पर है','ఇది ఉన్న బుడగలు పేల్చు'],
  match: ['Find the pairs that belong together!','साथ रहने वाली जोड़ियाँ ढूँढो!','కలిసి ఉండే జంటలను కనిపెట్టు!'],
  build: ['Put the words on the train, in the right order!','शब्दों को सही क्रम में रेल पर चढ़ाओ!','పదాలను సరైన వరుసలో రైలు ఎక్కించు!'],
  means: ['It means','इसका मतलब है','అంటే'],
  spell: ['Listen to the word, and choose!','शब्द सुनो और चुनो!','పదం విని, ఎంచుకో!'],
  same: ['Listen! These words share a sound.','सुनो! इन शब्दों में एक ध्वनि समान है।','విను! ఈ పదాల్లో ఒకే శబ్దం ఉంది.'],
} satisfies Record<string, T3>;
export const PRAISE: T3[] = [
  ['Wonderful!','शानदार!','అద్భుతం!'],['Yes! You listened so well.','हाँ! तुमने ध्यान से सुना।','అవును! చాలా శ్రద్ధగా విన్నావు.'],['Super thinking!','क्या खूब सोचा!','భలే ఆలోచించావు!'],
  ['Hurray!','वाह वाह!','శభాష్!'],['You are flying!','तुम तो उड़ रहे हो!','నువ్వు ఎగిరిపోతున్నావు!'],['That is it! Brilliant!','बिल्कुल सही! बहुत बढ़िया!','అదే! చాలా బాగుంది!'],['Your brain just grew!','तुम्हारा दिमाग अभी और बढ़ गया!','నీ మెదడు ఇప్పుడే ఇంకా పెరిగింది!'],['I love how you tried!','तुम्हारी कोशिश मुझे बहुत पसंद आई!','నీ ప్రయత్నం నాకు చాలా నచ్చింది!']];
export const RETRY: T3[] = [
  ['Almost! Try once more.','बस थोड़ा सा! फिर कोशिश करो।','దాదాపు వచ్చేసింది! మళ్ళీ ప్రయత్నించు.'],['Good try! Look again.','अच्छी कोशिश! फिर से देखो।','మంచి ప్రయత్నం! మళ్ళీ చూడు.'],['Hmm, not that one. You can do it!','हम्म, यह नहीं। तुम कर सकते हो!','ఊహూ, అది కాదు. నువ్వు చేయగలవు!']];
/** Written-only interface words (also spoken when a child presses and holds). */
export const TXT = {
  play: ['Play','खेलो','ఆడు'], about: ['About us','हमारे बारे में','మా గురించి'], klass: ['Class','कक्षा','తరగతి'], all: ['See all','सब देखो','అన్నీ చూడు'], subjects: ['Subjects','विषय','విషయాలు'], nextup: ['Next for you','आगे तुम्हारे लिए','తర్వాత నీ కోసం'], friends: ['My friends','मेरे दोस्त','నా నేస్తాలు'], every: ['Show every class','सारी कक्षाएँ दिखाओ','అన్ని తరగతులు చూపించు'], higher: ['Class 3 to 7','कक्षा 3 से 7','3 నుండి 7 తరగతులు'], newfriend: ['New friend!','नया दोस्त!','కొత్త నేస్తం!'],
  fly: ['Fly!','उड़ो!','ఎగురు!'], go: ['Let’s go','चलो','పద'], next: ['Next','आगे','తర్వాత'], again: ['Again','फिर से','మళ్ళీ'], done: ['Done','हो गया','అయిపోయింది'],
  home: ['Home','घर','ఇల్లు'], shelf: ['My toys','मेरे खिलौने','నా బొమ్మలు'], grown: ['Grown-ups','बड़ों के लिए','పెద్దల కోసం'], colours: ['colours home','रंग लौटे','రంగులు వచ్చాయి'],
  skip: ['Skip','छोड़ो','దాటవేయి'], mission: ['Today’s mission','आज का मिशन','ఈ రోజు పని'], hold: ['Hold for 2 seconds','2 सेकंड दबाए रखो','2 సెకన్లు నొక్కి ఉంచండి'],
  clear: ['Wipe','मिटाओ','తుడువు'], toy: ['New toy!','नया खिलौना!','కొత్త బొమ్మ!'], language: ['Language','भाषा','భాష'], hop: ['Hop!','कूदो!','గెంతు!'], row: ['Fill a row','कतार भरो','వరుస నింపు'], deal: ['Share one','एक बाँटो','ఒకటి పంచు'],
  offline: ['No internet, but you can keep playing','इंटरनेट नहीं है, पर खेलते रहो','ఇంటర్నెట్ లేదు, అయినా ఆడుకోవచ్చు'],
} satisfies Record<string, T3>;
export const PARTS = {
  letters: ['Letters','अक्षर','అక్షరాలు'], signs: ['Signs and sounds','मात्राएँ और ध्वनियाँ','గుర్తులు, శబ్దాలు'], words: ['Words','शब्द','పదాలు'], numbers: ['Numbers','संख्याएँ','సంఖ్యలు'], time: ['Days and months','दिन और महीने','రోజులు, నెలలు'], talk: ['Let’s talk','चलो बोलें','మాట్లాడుకుందాం'], sentences: ['Sentence trains','वाक्य-रेल','వాక్యాల రైళ్ళు'], grammar: ['Grammar','व्याकरण','వ్యాకరణం'],
} satisfies Record<string, T3>;
