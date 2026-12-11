export type MetroLocation = {
  slug: string;
  city: string;
  state: string;
  planningNote: string;
};

export const metroLocations: MetroLocation[] = [
  { slug: "mumbai", city: "Mumbai", state: "Maharashtra", planningNote: "Mumbai spans a wide urban area, so confirm the appointment venue and travel time before setting out." },
  { slug: "delhi", city: "Delhi", state: "Delhi", planningNote: "When planning a visit in Delhi, confirm the venue and appointment time before choosing your route." },
  { slug: "bengaluru", city: "Bengaluru", state: "Karnataka", planningNote: "A little advance planning can make it easier to fit a treatment around a busy Bengaluru day." },
  { slug: "hyderabad", city: "Hyderabad", state: "Telangana", planningNote: "Confirm the appointment venue in Hyderabad first so you can plan your journey with confidence." },
  { slug: "chennai", city: "Chennai", state: "Tamil Nadu", planningNote: "Choose a time that leaves room to arrive comfortably, and confirm the Chennai venue before travelling." },
  { slug: "kolkata", city: "Kolkata", state: "West Bengal", planningNote: "For a more relaxed visit in Kolkata, agree on the venue and timing directly before you set out." },
  { slug: "pune", city: "Pune", state: "Maharashtra", planningNote: "Plan a Pune appointment around the time you have available and confirm the venue directly." },
  { slug: "ahmedabad", city: "Ahmedabad", state: "Gujarat", planningNote: "Before travelling across Ahmedabad, check the confirmed appointment details with the spa." },
  { slug: "jaipur", city: "Jaipur", state: "Rajasthan", planningNote: "Set aside a little time around your Jaipur appointment so the visit can begin unhurried." },
  { slug: "surat", city: "Surat", state: "Gujarat", planningNote: "Confirm the Surat appointment venue and session length before arranging your day." },
  { slug: "lucknow", city: "Lucknow", state: "Uttar Pradesh", planningNote: "A confirmed time and venue make it easier to plan a comfortable spa visit in Lucknow." },
  { slug: "kanpur", city: "Kanpur", state: "Uttar Pradesh", planningNote: "Check the appointment details for Kanpur in advance, especially the venue and session length." },
  { slug: "nagpur", city: "Nagpur", state: "Maharashtra", planningNote: "For Nagpur enquiries, confirm availability and the exact venue before making travel plans." },
  { slug: "indore", city: "Indore", state: "Madhya Pradesh", planningNote: "Choose the treatment duration that suits your day in Indore, then confirm the appointment venue." },
  { slug: "kochi", city: "Kochi", state: "Kerala", planningNote: "Share your preferred time when enquiring in Kochi, and wait for venue confirmation before travelling." },
  { slug: "visakhapatnam", city: "Visakhapatnam", state: "Andhra Pradesh", planningNote: "Make your Visakhapatnam plans after the appointment time and venue have been confirmed." },
  { slug: "bhopal", city: "Bhopal", state: "Madhya Pradesh", planningNote: "A quick check of the confirmed Bhopal venue can help you arrive with time to settle in." },
  { slug: "patna", city: "Patna", state: "Bihar", planningNote: "When enquiring in Patna, ask for the current appointment time, venue and treatment duration." },
  { slug: "vadodara", city: "Vadodara", state: "Gujarat", planningNote: "Confirm the Vadodara venue and any access needs directly when arranging your appointment." },
  { slug: "chandigarh", city: "Chandigarh", state: "Chandigarh", planningNote: "Plan a Chandigarh treatment around a confirmed time and venue, with a few minutes to arrive." },
  { slug: "coimbatore", city: "Coimbatore", state: "Tamil Nadu", planningNote: "Share your preferred session length for Coimbatore and confirm where the appointment will take place." },
  { slug: "thiruvananthapuram", city: "Thiruvananthapuram", state: "Kerala", planningNote: "For Thiruvananthapuram enquiries, confirm the appointment details before you travel." },
  { slug: "mysuru", city: "Mysuru", state: "Karnataka", planningNote: "A confirmed venue and start time can help keep a Mysuru spa visit simple and unhurried." },
  { slug: "nashik", city: "Nashik", state: "Maharashtra", planningNote: "Check availability for Nashik and confirm the venue before arranging your day around a session." },
  { slug: "vijayawada", city: "Vijayawada", state: "Andhra Pradesh", planningNote: "Ask about the preferred treatment and timing for Vijayawada, then confirm the venue directly." },
  { slug: "guwahati", city: "Guwahati", state: "Assam", planningNote: "When planning in Guwahati, allow a little time to arrive and confirm the exact venue first." },
  { slug: "bhubaneswar", city: "Bhubaneswar", state: "Odisha", planningNote: "Confirm your Bhubaneswar appointment details in advance so you know where and when to arrive." },
  { slug: "ranchi", city: "Ranchi", state: "Jharkhand", planningNote: "Share your preferred day and treatment when enquiring in Ranchi; the spa will confirm the current venue." },
  { slug: "raipur", city: "Raipur", state: "Chhattisgarh", planningNote: "Before making Raipur travel plans, confirm the appointment time and exact location directly." },
  { slug: "jodhpur", city: "Jodhpur", state: "Rajasthan", planningNote: "A little advance notice helps you confirm a Jodhpur appointment and plan a comfortable arrival." },
  { slug: "madurai", city: "Madurai", state: "Tamil Nadu", planningNote: "Ask about the available session length in Madurai and confirm the venue before setting out." },
  { slug: "ludhiana", city: "Ludhiana", state: "Punjab", planningNote: "For Ludhiana, confirm the appointment venue and preferred time directly with the spa." },
  { slug: "amritsar", city: "Amritsar", state: "Punjab", planningNote: "Plan your Amritsar visit after confirming the time, venue and treatment details." },
  { slug: "agra", city: "Agra", state: "Uttar Pradesh", planningNote: "When enquiring in Agra, request the exact venue and allow time to settle before your treatment." },
  { slug: "varanasi", city: "Varanasi", state: "Uttar Pradesh", planningNote: "For Varanasi appointments, confirm where the session will take place before planning your route." },
  { slug: "prayagraj", city: "Prayagraj", state: "Uttar Pradesh", planningNote: "Share your preferred timing for Prayagraj and wait for venue confirmation before travelling." },
  { slug: "meerut", city: "Meerut", state: "Uttar Pradesh", planningNote: "Check current availability in Meerut and confirm the exact address with the spa before your visit." },
  { slug: "faridabad", city: "Faridabad", state: "Haryana", planningNote: "Confirm the Faridabad venue and session start time so you can plan a relaxed arrival." },
  { slug: "gurugram", city: "Gurugram", state: "Haryana", planningNote: "For a Gurugram appointment, agree on the venue and timing before planning around work or travel." },
  { slug: "ghaziabad", city: "Ghaziabad", state: "Uttar Pradesh", planningNote: "Ask for current Ghaziabad availability and the confirmed venue before travelling." },
  { slug: "noida", city: "Noida", state: "Uttar Pradesh", planningNote: "Confirm the Noida appointment venue and timing directly, then allow time to arrive comfortably." },
  { slug: "jabalpur", city: "Jabalpur", state: "Madhya Pradesh", planningNote: "When enquiring in Jabalpur, confirm availability, treatment duration and the appointment venue." },
  { slug: "gwalior", city: "Gwalior", state: "Madhya Pradesh", planningNote: "A direct venue confirmation helps you plan your Gwalior spa visit with fewer surprises." },
  { slug: "kota", city: "Kota", state: "Rajasthan", planningNote: "Choose a session length that works for your day in Kota and confirm the venue before setting out." },
  { slug: "rajkot", city: "Rajkot", state: "Gujarat", planningNote: "For Rajkot, request the latest appointment details and confirmed venue when you enquire." },
  { slug: "tiruchirappalli", city: "Tiruchirappalli", state: "Tamil Nadu", planningNote: "Confirm the appointment location and timing in Tiruchirappalli before making travel plans." },
  { slug: "hubballi", city: "Hubballi", state: "Karnataka", planningNote: "Share your preferred treatment in Hubballi and confirm the venue directly before the visit." },
  { slug: "dehradun", city: "Dehradun", state: "Uttarakhand", planningNote: "A confirmed Dehradun appointment gives you time to plan the journey and arrive at ease." },
  { slug: "mangaluru", city: "Mangaluru", state: "Karnataka", planningNote: "Ask about Mangaluru appointment availability and confirm the exact venue before travelling." },
  { slug: "puducherry", city: "Puducherry", state: "Puducherry", planningNote: "For Puducherry enquiries, agree on the appointment time and venue before arranging your visit." },
];

export function getMetroLocation(slug: string) {
  return metroLocations.find((location) => location.slug === slug);
}
