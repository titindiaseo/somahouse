import { blogposts, categories } from "@/lib/data";
import { getMetroLocation } from "@/lib/locations";

export type PageFaq = { question: string; answer: string };

const banks: Record<string, (name: string) => PageFaq[]> = {
  home: (name) => [
    { question: `What can I book at ${name}?`, answer: "The menu includes massage, facial and body treatments. Browse each service for its focus and session length." },
    { question: "How do I choose a first treatment?", answer: "Start with how you would like to feel and how much time you have. The spa can help narrow down the options." },
    { question: "Can I choose the massage pressure?", answer: "Yes. Share your preference before the session and ask for a change at any point." },
    { question: "Can I ask for a particular area to be focused on?", answer: "You can share a preferred focus and any areas you would like the therapist to avoid." },
    { question: "What should I mention before a treatment?", answer: "Tell the spa about allergies, sensitivities, injuries, pregnancy or other health considerations before booking." },
    { question: "How do I confirm an appointment?", answer: "Contact the spa with your preferred service, day and time. Wait for availability and venue confirmation before travelling." },
    { question: "Are treatment rates listed on the site?", answer: "Ask the spa to confirm the current rate and any appointment terms when you enquire." },
    { question: "What should I wear for a massage?", answer: "Wear what feels comfortable. Your therapist will explain draping and uncover only the area being treated." },
    { question: "Can two guests visit together?", answer: "A Couples Spa Escape is listed on the menu. Contact the spa to confirm arrangements and availability." },
    { question: "How early should I arrive?", answer: "Plan to arrive a few minutes early so you have time to settle in before the session." },
    { question: "Can I change a booking?", answer: "Contact the spa as early as possible and ask about the current change or cancellation terms." },
    { question: "Are spa services medical treatment?", answer: "No. Spa services support relaxation and general wellbeing and do not replace medical advice or care." },
  ],
  about: (name) => [
    { question: `What is the approach at ${name}?`, answer: "The experience is centered on thoughtful care, clear communication and a pace that lets guests feel at ease." },
    { question: "Which values guide the treatment experience?", answer: "Guest comfort, consent and personal preferences should guide each appointment." },
    { question: "How are treatments selected for the menu?", answer: "The menu groups massage, facial and body rituals by their purpose and session length so guests can compare options." },
    { question: "Can the therapist tailor a session to me?", answer: "Yes. Discuss your preferences, pressure and areas to avoid before the service begins." },
    { question: "How does the spa support guest comfort?", answer: "The therapist should check in before the treatment and welcome requests for adjustments or a pause." },
    { question: "What information should guests share?", answer: "Mention allergies, sensitivities, injuries, pregnancy or other relevant health considerations in advance." },
    { question: "Does the website show a confirmed branch address?", answer: "City information is for planning enquiries. Contact the spa to confirm the current venue before travelling." },
    { question: "How can I learn about the treatment styles?", answer: "Visit the treatment menu for descriptions, session lengths and links to individual service pages." },
    { question: "Can I enquire before choosing a service?", answer: "Yes. Share what you are looking for and how much time you have, and ask which current option may suit." },
    { question: "Where can I find guest policies?", answer: "Ask the spa about booking, payment, changes and cancellation terms before confirming an appointment." },
    { question: "Are treatments intended to diagnose a condition?", answer: "No. Spa services are for relaxation and general wellbeing, not diagnosis or medical treatment." },
    { question: "How do I contact Soma House?", answer: "Use the contact page or the phone and WhatsApp links to ask a question or request appointment details." },
  ],
  treatments: (name) => [
    { question: `What treatment styles are on the ${name} menu?`, answer: "Options include flowing massage, focused muscle work, aromatherapy, hot stones, facials and body care." },
    { question: "How do I compare treatment durations?", answer: "Each service page lists its session length. Compare the time with the focus you want from the visit." },
    { question: "Which service is a gentle starting point?", answer: "Swedish massage or aromatherapy may be a comfortable place to begin; tell the spa about your preferences." },
    { question: "What if I prefer firmer pressure?", answer: "Mention your preference before the treatment and keep communicating so the pressure remains comfortable." },
    { question: "Can I request lighter pressure during deep tissue work?", answer: "Yes. Deep tissue should be adjusted to your comfort, and you can request less pressure or a pause." },
    { question: "What is included in the facial service?", answer: "The Radiance Facial page describes a personalized cleanse, exfoliation, mask and restorative massage." },
    { question: "How should I prepare for a body polish?", answer: "Ask the spa about preparation and share any skin sensitivities or allergies before booking." },
    { question: "Can I combine more than one treatment?", answer: "Contact the spa to ask whether services can be combined within your available appointment time." },
    { question: "Are listed durations hands-on treatment time?", answer: "Confirm what the listed duration includes when booking, including any settling-in or consultation time." },
    { question: "How do I find current prices?", answer: "Request current rates and any terms directly from the spa before confirming." },
    { question: "Can a treatment be changed after it starts?", answer: "You can speak up to change pressure, focus or pause the session at any time." },
    { question: "Who should I consult about a health concern?", answer: "Speak with a qualified health professional and tell the spa about relevant concerns before booking." },
  ],
  location: (name) => [
    { question: `Is there a confirmed Soma House branch in ${name}?`, answer: `This ${name} city guide is not a published branch address. Contact the spa to confirm whether an appointment can be arranged and where it would take place.` },
    { question: `How do I enquire about a treatment in ${name}?`, answer: `Send your preferred service, date and time for ${name}. The spa will confirm current availability and the exact venue.` },
    { question: `Which services can I ask about for ${name}?`, answer: "The menu includes massage, facial and body treatments. Ask which options are currently available for your enquiry." },
    { question: `When should I plan travel within ${name}?`, answer: `Wait for a confirmed address and appointment time before arranging travel around ${name}.` },
    { question: `Can I request massage pressure preferences in ${name}?`, answer: "Yes. Share your preferred pressure before the session and ask for adjustments whenever needed." },
    { question: `What should I confirm before travelling to ${name}?`, answer: "Confirm the venue, appointment time, service duration, current rate and any access details directly." },
    { question: `Can I ask about a facial appointment in ${name}?`, answer: "Yes. Ask about current facial availability and mention skin sensitivities or allergies before booking." },
    { question: `How much time should I allow for a ${name} appointment?`, answer: "Choose a service length from the treatment menu, then confirm what time to arrive and any consultation time." },
    { question: `Can the spa accommodate a preferred day in ${name}?`, answer: "Share a preferred day and a backup time when you enquire; the team can confirm current options." },
    { question: `Are city page rates specific to ${name}?`, answer: "Rates and appointment terms should be confirmed directly. The city page does not publish a local branch price list." },
    { question: `What personal needs should I mention for ${name}?`, answer: "Share allergies, sensitivities, injuries, pregnancy, mobility or access requirements before confirming." },
    { question: `Who can help me plan a ${name} visit?`, answer: "Contact Soma House with your city and treatment questions. Please travel only after receiving venue confirmation." },
  ],
  treatment: (name) => [
    { question: `What is the focus of ${name}?`, answer: `${name} is described on this page with its treatment style and the experience it is intended to support.` },
    { question: `How long is a ${name} session?`, answer: "Check the session length listed in the treatment details and confirm what that duration includes when booking." },
    { question: `Who might enjoy ${name}?`, answer: "The treatment page explains who it may suit. Share your goals and comfort preferences with the spa before choosing." },
    { question: `Can ${name} be customized?`, answer: "Discuss preferred pressure, focus and areas to avoid before the service. You can ask for adjustments during it." },
    { question: `What should I tell the therapist before ${name}?`, answer: "Mention allergies, sensitivities, injuries, pregnancy or health considerations before the appointment begins." },
    { question: `Does ${name} need preparation?`, answer: "Ask the spa whether any preparation is recommended, especially if the service involves oils, heat or exfoliation." },
    { question: `Can I pause ${name} if needed?`, answer: "Yes. You may ask the therapist to change pressure or focus, pause or stop the session at any time." },
    { question: `What should I wear for ${name}?`, answer: "Wear what feels comfortable. The therapist will explain draping and privacy before the treatment." },
    { question: `How can I book ${name}?`, answer: "Contact the spa with your preferred date and time. Confirm current availability, venue and rate before you travel." },
    { question: `Can I request ${name} as a gift?`, answer: "Ask the spa whether gift arrangements are currently available and what terms apply." },
    { question: `Is ${name} a medical service?`, answer: "No. Spa services are for relaxation and general wellbeing and are not medical advice or treatment." },
    { question: `What if I am unsure about ${name}?`, answer: "Ask the spa about the treatment style and consult a qualified health professional about any medical concern." },
  ],
  blog: (name) => [
    { question: `What is the main idea in “${name}”?`, answer: "The article offers practical wellness guidance to help readers make a considered choice at their own pace." },
    { question: `Who may find “${name}” useful?`, answer: "Readers exploring personal wellbeing, spa visits or ways to make time for rest may find the topic useful." },
    { question: `Can I apply the suggestions in “${name}” at home?`, answer: "Many general relaxation ideas can be adapted to your routine. Choose what feels comfortable and appropriate for you." },
    { question: `Does “${name}” recommend a specific treatment?`, answer: "Use the treatment menu to compare current services and ask the spa which option fits your preferences." },
    { question: `Where can I learn more about massage styles?`, answer: "Read the treatment pages for descriptions of the massage options and their session lengths." },
    { question: `What if the advice in “${name}” does not suit me?`, answer: "Wellbeing is personal. Skip anything uncomfortable and ask a qualified health professional about health concerns." },
    { question: `How do I prepare for a first spa visit?`, answer: "Confirm your appointment and venue, share relevant sensitivities and ask questions before the treatment begins." },
    { question: `Can a spa treatment replace healthcare?`, answer: "No. Spa services support relaxation and do not replace medical advice, diagnosis or treatment." },
    { question: `Where can I find related Soma House articles?`, answer: "Visit the journal index to browse other wellness notes and visit planning articles." },
    { question: `How do I ask about a service mentioned in “${name}”?`, answer: "Use the contact page and include the treatment name and any questions you would like answered." },
    { question: `Can I share my preferences during a treatment?`, answer: "Yes. Communicate your preferences before the session and request changes whenever you need them." },
    { question: `Where can I see current service details?`, answer: "The treatment menu is the best place to review service descriptions; confirm rates and availability directly." },
  ],
  contact: (name) => [
    { question: `What can I ask through ${name}?`, answer: "You can ask about treatments, appointment availability, rates, venue details and comfort or access needs." },
    { question: "What details help with an appointment enquiry?", answer: "Include your preferred treatment, day, time and a way for the spa to reply." },
    { question: "How do I request a call back?", answer: "Use the listed phone contact and share a convenient time for a return call." },
    { question: "Can I contact the spa on WhatsApp?", answer: "Use the WhatsApp contact button to ask a question or enquire about an appointment." },
    { question: "Should I wait for confirmation before visiting?", answer: "Yes. Confirm the date, time and exact venue directly before travelling." },
    { question: "Can I ask about current treatment rates?", answer: "Yes. Request the current rate and any booking terms before you confirm." },
    { question: "How do I explain a pressure preference?", answer: "Mention whether you prefer lighter or firmer pressure, and keep communicating during the treatment." },
    { question: "Can I mention an allergy when I enquire?", answer: "Please share allergies, sensitivities and relevant health considerations as early as possible." },
    { question: "What if I need to change my appointment?", answer: "Contact the spa promptly and ask about the current change and cancellation policy." },
    { question: "Can someone help me choose a treatment?", answer: "Share what you hope to get from the visit and how much time you have; ask about suitable current options." },
    { question: "Can I ask about access arrangements?", answer: "Yes. Tell the spa what access support you need and confirm arrangements before travelling." },
    { question: "Where can I read answers before contacting you?", answer: "Visit the FAQ page for guidance about treatments, comfort and planning a visit." },
  ],
  price: (name) => [
    { question: `How can I get current ${name} rates?`, answer: "Contact the spa for current prices and confirm any applicable appointment terms before booking." },
    { question: "Are prices different by treatment duration?", answer: "Ask for the rate for the specific treatment and session length you are considering." },
    { question: "Does the price page guarantee a booking slot?", answer: "No. Availability is confirmed separately when you enquire about a date and time." },
    { question: "Should I confirm the total before my visit?", answer: "Yes. Confirm the current rate and any other charges directly before accepting an appointment." },
    { question: "Can I compare rates for massage styles?", answer: "Ask the spa for rates for each service you are considering, including its session duration." },
    { question: "Are city page prices specific to each location?", answer: "City pages are planning guides, not branch price lists. Confirm venue and rates directly." },
    { question: "Can I ask about a couples treatment rate?", answer: "Yes. Ask whether the Couples Spa Escape is available and confirm its current rate and arrangements." },
    { question: "Do gift bookings have separate terms?", answer: "Ask whether gift arrangements are available and request the current terms before purchasing." },
    { question: "When do I pay for an appointment?", answer: "Confirm payment timing and accepted methods with the spa when arranging your booking." },
    { question: "Can a rate change after I enquire?", answer: "Request confirmation of the rate that applies to your appointment before you finalize it." },
    { question: "How do I find treatment durations?", answer: "Each treatment page lists its session length. Ask whether consultation or settling-in time is additional." },
    { question: "Who can explain a price question?", answer: "Contact the spa directly and mention the service and duration so the team can give relevant details." },
  ],
  faq: (name) => [
    { question: `How should I use the ${name} page?`, answer: "Open the questions relevant to your visit and contact the spa if you need details about a specific appointment." },
    { question: "How do I select the right massage?", answer: "Consider the style, session length and pressure you prefer, then ask the spa if you are unsure." },
    { question: "Can I decide the pressure during the session?", answer: "Yes. Tell your therapist if you want lighter or firmer pressure or a different focus." },
    { question: "What information should I share for my safety?", answer: "Tell the spa about allergies, sensitivities, pregnancy, injuries or other health considerations." },
    { question: "Will the therapist explain draping?", answer: "The therapist should explain privacy and draping before the treatment; ask if anything is unclear." },
    { question: "Can I stop a treatment at any time?", answer: "Yes. You can request an adjustment, pause or end the session whenever you need to." },
    { question: "What if I arrive late?", answer: "Contact the spa as soon as possible. The team can explain whether the appointment can still go ahead." },
    { question: "Where do I confirm the appointment venue?", answer: "Ask the spa directly and wait for the confirmed address before travelling." },
    { question: "How do I ask about cancellations?", answer: "Request the current cancellation and rescheduling terms when you make the booking." },
    { question: "Can I bring a companion?", answer: "Ask the spa about guest arrangements when you enquire, especially for shared treatments." },
    { question: "Are treatments suitable for every health condition?", answer: "Suitability depends on individual circumstances. Consult a qualified health professional and tell the spa about concerns." },
    { question: "Who should I contact if an answer is missing?", answer: "Use the contact page or call/WhatsApp links and describe your question before booking." },
  ],
};

function contextualFaqs(key: string, name: string) {
  return banks[key](name);
}

function focusedFaqs(topic: string): PageFaq[] {
  const common = [
    { question: `What is the purpose of the ${topic} page?`, answer: `This page provides information about ${topic} at Soma House Spa. Contact the spa directly if you need a detail confirmed for your visit.` },
    { question: `Where can I find the latest ${topic} information?`, answer: "The website is updated as information changes; confirm time-sensitive details with the spa before making plans." },
    { question: `Who should I contact about ${topic}?`, answer: "Use the contact page, phone link or WhatsApp link to ask the Soma House team." },
    { question: `Can I ask a question before booking?`, answer: "Yes. Share your question and any relevant appointment details before you decide." },
    { question: `Does this page confirm an appointment?`, answer: "No. Appointments, availability and venue details must be confirmed directly with the spa." },
    { question: `Where can I review the treatment menu?`, answer: "Visit the treatments page to compare service descriptions and session lengths." },
    { question: `How do I share a comfort preference?`, answer: "Mention your needs while enquiring and remind your therapist before the session begins." },
    { question: `Can I request more details about a service?`, answer: "Yes. Include the service name in your message so the team can respond with relevant information." },
    { question: `What if my circumstances change?`, answer: "Contact the spa promptly and ask how the current booking terms apply to your appointment." },
    { question: `Are spa treatments medical care?`, answer: "No. Treatments are for relaxation and general wellbeing and are not a substitute for medical care." },
    { question: `What should I disclose before a treatment?`, answer: "Share allergies, sensitivities, injuries, pregnancy or any other health considerations in advance." },
    { question: `Where can I browse other Soma House pages?`, answer: "Use the site navigation to explore treatments, the journal, city guides and contact information." },
  ];
  const specific: Record<string, PageFaq[]> = {
    "privacy information": [
      { question: "What personal information might I share in an enquiry?", answer: "Only provide details needed to respond to your request or arrange an appointment." },
      { question: "Should I include sensitive health details in a public review?", answer: "Avoid posting private health or identifying information in a public review. Share relevant treatment considerations directly with the spa." },
      { question: "How can I ask about information handling?", answer: "Contact Soma House directly with a privacy question before submitting personal details." },
      { question: "Does an enquiry guarantee a booking?", answer: "No. An enquiry is a request; the spa must confirm availability and appointment details." },
      { question: "What information is needed to arrange a visit?", answer: "A preferred service, date and time are usually enough to begin an enquiry; provide additional details only when relevant." },
      { question: "Can I ask for a correction to my enquiry details?", answer: "Contact the spa and identify the information you would like corrected." },
      { question: "Are reviews public?", answer: "Reviews submitted through the site may appear publicly, so do not include details you want kept private." },
      { question: "How do I avoid sharing unnecessary data?", answer: "Use only the contact details needed for a reply and keep unrelated personal information out of messages." },
      { question: "Does the site use cookies?", answer: "Your browser may store technical data needed for site operation. Check your browser settings for cookie controls." },
      { question: "Can I contact the spa without WhatsApp?", answer: "Yes. Use the phone contact or other contact details listed on the site." },
      { question: "Where should I send a privacy request?", answer: "Use the contact page to send your request directly to Soma House." },
      { question: "How can I read the booking terms?", answer: "Open the terms page and confirm appointment-specific details with the spa." },
    ],
    "booking terms": [
      { question: "When is an appointment considered confirmed?", answer: "Wait for the spa to confirm your date, time, service and venue directly." },
      { question: "How do I check the cancellation terms?", answer: "Ask for the current cancellation and rescheduling policy before you confirm a booking." },
      { question: "What happens if I arrive late?", answer: "Contact the spa as soon as possible; the team will explain whether the session can still be accommodated." },
      { question: "Are rates fixed when I first enquire?", answer: "Ask the spa to confirm the current rate and any applicable terms before finalizing an appointment." },
      { question: "Can I request a change to my service?", answer: "Contact the spa before your appointment and ask whether the change can be accommodated." },
      { question: "Can the spa change the appointment venue?", answer: "Confirm the exact venue directly before travelling and check again if the spa notifies you of a change." },
      { question: "Can I book for another guest?", answer: "Ask the spa what details are needed when arranging a booking for someone else." },
      { question: "How should I handle a disagreement about a booking?", answer: "Contact the spa directly with the appointment details so the team can review the issue." },
      { question: "Are treatments available to everyone?", answer: "Suitability can vary; disclose relevant health considerations and consult a qualified health professional if needed." },
      { question: "Can I stop or adjust a session?", answer: "You can request a change, pause or stop at any time during the service." },
      { question: "Do city pages establish a local branch?", answer: "No. Confirm the actual appointment venue with the spa before setting out." },
      { question: "Where can I ask about payment terms?", answer: "Contact the spa before booking to confirm payment timing and accepted methods." },
    ],
    "spa gallery": [
      { question: "What can I explore in the spa gallery?", answer: "The gallery offers a visual look at spa settings, treatment details and wellness moments." },
      { question: "Do gallery images represent every treatment room?", answer: "Images are illustrative and may not show the exact room or venue for your appointment." },
      { question: "Can I confirm the appointment venue from a photo?", answer: "No. Contact the spa for the exact confirmed venue and directions." },
      { question: "Can I ask about a treatment shown in a photograph?", answer: "Yes. Describe the image or service and ask whether that treatment is currently available." },
      { question: "Are photos a substitute for a consultation?", answer: "No. Discuss your preferences, questions and relevant health considerations directly with the spa." },
      { question: "Can I request a particular atmosphere?", answer: "Share what helps you feel comfortable when enquiring; the spa can explain what arrangements are possible." },
      { question: "Where do I find treatment descriptions?", answer: "Open the treatment menu for service details and session lengths." },
      { question: "Can I share feedback about the gallery?", answer: "Use the contact page to send feedback or ask a question about the images." },
      { question: "Do gallery images show current availability?", answer: "No. Availability is confirmed separately for each appointment enquiry." },
      { question: "Can I use an image to choose a service?", answer: "Use photos for inspiration, then read the service details and confirm specifics with the spa." },
      { question: "How do I enquire after browsing the gallery?", answer: "Contact the spa with the treatment you are interested in and your preferred time." },
      { question: "What other visual pages are available?", answer: "Explore the videos page and treatment pages for more information about Soma House." },
    ],
    "spa videos": [
      { question: "What is shown in the spa videos?", answer: "Videos provide a visual introduction to the Soma House spa experience and wellness services." },
      { question: "Does a video guarantee the same room for my visit?", answer: "No. Confirm the venue and any room-specific details directly when booking." },
      { question: "Can I book a treatment shown in a video?", answer: "Ask whether the service shown is currently offered and confirm its duration, rate and availability." },
      { question: "Are videos a complete description of a treatment?", answer: "No. Read the treatment page and contact the spa with questions about what a session includes." },
      { question: "Can I ask about accessibility after viewing a video?", answer: "Yes. Contact the spa directly to discuss access arrangements for the confirmed venue." },
      { question: "Where can I see still photos?", answer: "Visit the gallery page for spa imagery and treatment photographs." },
      { question: "Can I request a quieter experience?", answer: "Share your preferences when enquiring and ask what arrangements can be made." },
      { question: "Do videos show appointment availability?", answer: "No. The spa confirms available days and times separately." },
      { question: "How do I find details about massage styles?", answer: "Browse the treatment menu and its individual service pages." },
      { question: "Can I contact the spa about something in a clip?", answer: "Yes. Describe the video or treatment you saw so the team can answer accurately." },
      { question: "Can I change my preferences during a session?", answer: "Yes. Ask for adjustments or a pause whenever you need one." },
      { question: "Are spa services medical care?", answer: "No. Spa treatments are for relaxation and general wellbeing, not medical diagnosis or care." },
    ],
    "wellness journal": [
      { question: "What topics appear in the wellness journal?", answer: "The journal includes notes on rest, massage choices and preparing for a first spa visit." },
      { question: "Where can I read the full article?", answer: "Select a journal card to open its complete article and related guidance." },
      { question: "Does journal guidance replace professional advice?", answer: "No. Consult a qualified health professional about medical or health concerns." },
      { question: "Can I use an article to choose a service?", answer: "Use articles as general guidance, then compare the treatment pages and ask the spa about current options." },
      { question: "How often should I follow a relaxation ritual?", answer: "Choose a routine that fits your own schedule and feels comfortable; there is no required frequency." },
      { question: "Where can I find massage explanations?", answer: "Read the massage related articles and treatment pages for descriptions of the listed styles." },
      { question: "Can I suggest a journal topic?", answer: "Send your suggestion through the contact page." },
      { question: "Are articles written for every individual situation?", answer: "No. The articles provide general information and cannot account for every personal circumstance." },
      { question: "How do I ask about a treatment mentioned in an article?", answer: "Contact the spa and include the service name or article topic in your enquiry." },
      { question: "Can a treatment relieve a medical condition?", answer: "Spa services are not medical treatment. Seek advice from a qualified healthcare professional." },
      { question: "Where can first-time visitors find guidance?", answer: "Open the first spa visit article and confirm appointment details directly with the spa." },
      { question: "What can I read after an article?", answer: "Browse the treatment menu, FAQ page or city guides for your next planning step." },
    ],
    "creator information": [
      { question: "What is the creator information page for?", answer: "It provides a contact point for creators who want to discuss relevant content or collaboration enquiries." },
      { question: "How can a creator get in touch?", answer: "Use the contact page and include a short introduction, the proposed idea and a preferred reply method." },
      { question: "Does submitting an idea guarantee a partnership?", answer: "No. The team reviews each enquiry and will reply if there is a suitable next step." },
      { question: "What details should a collaboration enquiry include?", answer: "Describe your audience, proposed format, timing and how the idea relates to spa or wellness content." },
      { question: "Can I ask about filming at the spa?", answer: "Ask for written approval and venue details before planning any filming or photography." },
      { question: "Can I use Soma House photographs in my content?", answer: "Request permission before using any site image, logo or other branded material." },
      { question: "Should I send a large media file in my first message?", answer: "Begin with a concise enquiry and a link to relevant work rather than attaching large files." },
      { question: "How long will a response take?", answer: "Response times can vary. Include clear contact details and allow the team time to review your message." },
      { question: "Can creators ask about a treatment for a feature?", answer: "Yes. Mention the treatment, proposed coverage and timing; availability and any arrangements must be confirmed." },
      { question: "Can I publish guest or staff images?", answer: "Obtain permission from everyone depicted and approval from the spa before publishing identifiable content." },
      { question: "Where can I review the services first?", answer: "The treatment menu and gallery provide an introduction to the listed spa experiences." },
      { question: "Who handles creator questions?", answer: "Send creator enquiries through the contact page so they can be directed to the appropriate person." },
    ],
    "service guide": [
      { question: "What service information is available in this guide?", answer: "The guide points visitors toward massage, facial and body treatment details on the Soma House site." },
      { question: "How do I confirm a service is currently offered?", answer: "Contact the spa and ask about current availability before making plans." },
      { question: "Can I compare treatment lengths?", answer: "Yes. Review individual treatment pages and confirm what the duration includes." },
      { question: "What should I share when asking for a service?", answer: "Include the treatment you are interested in, timing preferences and any comfort or access needs." },
      { question: "Can services be adapted to my preferences?", answer: "Discuss pressure, focus and areas to avoid with the therapist before the session." },
      { question: "How do I ask about a service rate?", answer: "Request the current rate and appointment terms directly from the spa." },
      { question: "Does this guide list a confirmed venue?", answer: "No. Confirm the exact venue and directions with the spa before travelling." },
      { question: "Can I book two services together?", answer: "Ask whether the services can be combined within the available appointment time." },
      { question: "What if I have a skin sensitivity?", answer: "Tell the spa before booking, especially for facial, oil or exfoliation services." },
      { question: "Are listed services healthcare?", answer: "No. Spa services support relaxation and general wellbeing, not medical diagnosis or treatment." },
      { question: "How do I make a service enquiry?", answer: "Use the contact page or phone and WhatsApp links and mention the service name." },
      { question: "Can I change my service request later?", answer: "Contact the spa promptly to ask whether your requested change can be accommodated." },
    ],
    "category guide": [
      { question: "How are services grouped on the category page?", answer: "The categories help visitors browse massage, facial and body care options." },
      { question: "What does a category description tell me?", answer: "It summarizes the service style and the kind of experience the treatment is designed to offer." },
      { question: "Where can I see the full treatment details?", answer: "Open an individual treatment page for its description, duration and booking link." },
      { question: "Can I choose by session length?", answer: "Compare the durations shown on the service cards and treatment pages." },
      { question: "Can I ask for help comparing categories?", answer: "Yes. Tell the spa what you hope to get from your visit and how much time you have." },
      { question: "Are category pages a booking confirmation?", answer: "No. Contact the spa to confirm availability, rate, appointment time and venue." },
      { question: "Can I adjust a treatment within a category?", answer: "Share pressure and focus preferences with your therapist and request adjustments at any time." },
      { question: "What if a category is not suitable for me?", answer: "Ask the spa about alternatives and consult a qualified health professional about health concerns." },
      { question: "Do categories include current prices?", answer: "Request current rates directly from the spa before confirming a booking." },
      { question: "Can I browse categories on a phone?", answer: "Yes. The treatment menu is designed to be browsed on mobile and desktop screens." },
      { question: "How should I prepare before choosing?", answer: "Consider your preferred experience, time available and any sensitivities you need to mention." },
      { question: "Where can I ask a question about a category?", answer: "Use the contact page and include the service or category name in your message." },
    ],
  };
  return specific[topic] ?? common;
}

export function getPageFaqs(pathname: string): PageFaq[] {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path === "/") return contextualFaqs("home", "Soma House Spa");
  if (path === "/about.html") return contextualFaqs("about", "Soma House Spa");
  if (path === "/treatments.html") return contextualFaqs("treatments", "treatment");
  if (path === "/faq.html") return contextualFaqs("faq", "spa FAQ");
  if (path === "/contact-us.html") return contextualFaqs("contact", "the contact page");
  if (path === "/price.html") return contextualFaqs("price", "spa");
  if (path.startsWith("/location/")) {
    const city = getMetroLocation(path.split("/")[2])?.city ?? "your city";
    return contextualFaqs("location", city);
  }
  if (path === "/location.html") return contextualFaqs("location", "your chosen city");
  if (path.startsWith("/treatments/")) {
    const slug = path.split("/")[2].replace(/\.html$/, "");
    const treatment = categories.find((item) => item.slug === slug)?.title ?? "this treatment";
    return contextualFaqs("treatment", treatment);
  }
  if (path.startsWith("/blog/")) {
    const slug = path.split("/")[2].replace(/\.html$/, "");
    const article = blogposts.find((item) => item.slug === slug)?.title ?? "this wellness article";
    return contextualFaqs("blog", article);
  }
  const staticContexts: Record<string, [string, string]> = {
    "/blog.html": ["wellness journal", ""],
    "/gallery.html": ["spa gallery", ""],
    "/videos.html": ["spa videos", ""],
    "/privacy.html": ["privacy information", ""],
    "/terms.html": ["booking terms", ""],
    "/call-girls.html": ["service guide", ""],
    "/creators.html": ["creator information", ""],
    "/Category.html": ["category guide", ""],
  };
  const context = staticContexts[path];
  if (context) return focusedFaqs(context[0]);
  if (path.startsWith("/Category/")) return contextualFaqs("treatment", decodeURIComponent(path.split("/")[2].replaceAll("-", " ")));
  return contextualFaqs("home", "Soma House Spa");
}
