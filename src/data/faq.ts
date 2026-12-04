/**
 * FAQ: rendered as an accordion AND emitted as FAQPage JSON-LD for Google.
 * Plain text only in answers (no HTML) so the schema stays valid.
 */
import { site, fmtTime, hoursSummary, isSet } from "../config/site";

const deliveryPartners = [isSet(site.zomato) && "Zomato", isSet(site.swiggy) && "Swiggy"].filter(Boolean).join(" or ");

// TODO: confirm each answer matches how you actually run the restaurant, and
//       add specifics (e.g. "Free parking in the basement of X mall").
export const faqs: { q: string; a: string }[] = [
  {
    q: "Is everything vegetarian?",
    a: "Yes. Our Dham is fully vegetarian, cooked the traditional pahadi way, and so is every dish on the menu. Tell us about any allergies when you order and the kitchen will guide you.",
  },
  {
    q: "Do I need to book?",
    a: `Walk-ins are always welcome, but weekend lunches and Dham hours (${fmtTime(site.dhamHours.open)}–${fmtTime(site.dhamHours.close)}) get busy. A quick WhatsApp message with your time and number of people saves you the wait.`,
  },
  {
    q: "Is there parking?",
    a: "WhatsApp us before you leave and we'll send you a pin to the most convenient parking near the restaurant.",
  },
  {
    q: "Is it family and kid friendly?",
    a: "Absolutely. Dham was made for big families. We're happy to seat large groups together and the kitchen can make dishes milder for little ones. Kids usually head straight for the Mittha.",
  },
  {
    q: "Do you deliver?",
    a: deliveryPartners
      ? `Yes, order on ${deliveryPartners}, or WhatsApp us for takeaway. We're open ${hoursSummary()}.`
      : `WhatsApp us your order for takeaway and we'll have it packed and ready. We're open ${hoursSummary()}.`,
  },
];
