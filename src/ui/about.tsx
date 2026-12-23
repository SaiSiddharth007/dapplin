import { at, type T3 } from '../core/types';
import { save } from '../core/store';
import { Icon, colour, skin, tx } from './bits';
import { Pip } from './pip';

export const SITE = 'https://meesala-prasadarao.vercel.app', LINKEDIN = 'https://www.linkedin.com/in/prasada-rao-meesala-46678b67/';
const NAME: T3 = ['Meesala Prasada Rao', 'मीसाला प्रसाद राव', 'మీసాల ప్రసాద రావు'];
const ROLE: T3 = ['SGT Teacher and State Resource Person', 'एस.जी.टी. शिक्षक और स्टेट रिसोर्स पर्सन', 'ఎస్.జి.టి. ఉపాధ్యాయుడు, స్టేట్ రిసోర్స్ పర్సన్'];
const SCHOOL: T3 = ['MPPS, Patharega, RB Puram, Vizianagaram', 'एम.पी.पी.एस., पाथरेगा, आर.बी. पुरम, विजयनगरम', 'ఎం.పి.పి.ఎస్., పాతరేగ, ఆర్.బి. పురం, విజయనగరం'];
const x = (e: string, h: string, t: string) => at([e, h, t], save.medium);

/** The person behind Dapplin. */
export function About() {
  const m = save.medium;
  return <main class="about">
    <section class="creator"><img class="photo" src="/creator.webp" alt={at(NAME, m)} width="640" height="711" />
      <div><small>{x('Creator of Dapplin', 'डैपलिन के निर्माता', 'డాప్లిన్ సృష్టికర్త')}</small><h1>{at(NAME, m)}</h1><p class="role">{at(ROLE, m)}</p><p class="school">{x('Currently at', 'वर्तमान विद्यालय:', 'ప్రస్తుత పాఠశాల:')} {at(SCHOOL, m)}</p>
        <p class="bio">{x('He teaches children every day, and as a State Resource Person he helps with textbooks, handbooks, assessments and teacher training across Andhra Pradesh. Dapplin brings that classroom experience to every child, free of cost.', 'वे रोज़ बच्चों को पढ़ाते हैं, और स्टेट रिसोर्स पर्सन के रूप में पूरे आंध्र प्रदेश में पाठ्यपुस्तकों, पुस्तिकाओं, मूल्यांकन और शिक्षक प्रशिक्षण में मदद करते हैं। डैपलिन कक्षा का यही अनुभव हर बच्चे तक मुफ़्त पहुँचाता है।', 'ఆయన రోజూ పిల్లలకు పాఠాలు చెబుతారు. స్టేట్ రిసోర్స్ పర్సన్‌గా ఆంధ్రప్రదేశ్ అంతటా పాఠ్యపుస్తకాలు, కరదీపికలు, మూల్యాంకనం, ఉపాధ్యాయ శిక్షణలో సహకరిస్తారు. ఆ తరగతి గది అనుభవాన్ని డాప్లిన్ ప్రతి బిడ్డకూ ఉచితంగా అందిస్తుంది.')}</p>
        <div class="visit"><a class="btn" style={skin(colour('te'))} href={SITE} target="_blank" rel="noopener noreferrer">{x('His website', 'उनकी वेबसाइट', 'ఆయన వెబ్‌సైట్')}<Icon n="link" /></a><a class="btn" style={skin(colour('en'))} href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn<Icon n="link" /></a></div></div></section>
    <section class="aboutmore"><Pip mood="wave" /><div><h2>{x('Why Dapplin?', 'डैपलिन क्यों?', 'డాప్లిన్ ఎందుకు?')}</h2><p>{x('Every child deserves a patient teacher, a good story and lessons in the language they speak at home. Dapplin is free for everyone, from Kindergarten to Class 7, with no adverts and no sign-up.', 'हर बच्चे को एक धैर्यवान शिक्षक, अच्छी कहानी और अपनी भाषा में पाठ मिलना चाहिए। डैपलिन के.जी. से कक्षा 7 तक सबके लिए मुफ़्त है, बिना विज्ञापन और बिना साइन-अप।', 'ప్రతి బిడ్డకూ ఓర్పు గల గురువు, మంచి కథ, ఇంట్లో మాట్లాడే భాషలో పాఠాలు దొరకాలి. డాప్లిన్ కె.జి. నుండి 7వ తరగతి వరకు అందరికీ ఉచితం. ప్రకటనలు లేవు, సైన్-అప్ లేదు.')}</p></div></section>
  </main>;
}
/** A small invitation at the foot of the home page. */
export const CreatorCard = ({ open }: { open: () => void }) => <button class="creatorcard" onClick={open}><img src="/creator.webp" alt="" loading="lazy" /><span><small>{tx('about')}</small><strong>{at(NAME, save.medium)}</strong><span>{at(ROLE, save.medium)}</span></span><Icon n="next" /></button>;
