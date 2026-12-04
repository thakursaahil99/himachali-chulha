/**
 * Guest reviews shown in "What our guests say".
 *
 * TODO: paste 3 REAL Google reviews below (copy the text exactly, use the
 *       reviewer's first name + last initial). Set `placeholder: false` on each.
 *       While `placeholder` is true the card shows a neutral "Your review could
 *       be here" message, and no invented quote is ever published.
 */
export type Review = {
  name: string;
  stars: 1 | 2 | 3 | 4 | 5;
  text: string;
  source: "Google";
  placeholder: boolean;
};

export const reviews: Review[] = [
  {
    name: "[Reviewer name]", // TODO: real reviewer, e.g. "Ankita S."
    stars: 5,
    text: "[Paste a real Google review here]", // TODO
    source: "Google",
    placeholder: true,
  },
  {
    name: "[Reviewer name]", // TODO
    stars: 5,
    text: "[Paste a real Google review here]", // TODO
    source: "Google",
    placeholder: true,
  },
  {
    name: "[Reviewer name]", // TODO
    stars: 5,
    text: "[Paste a real Google review here]", // TODO
    source: "Google",
    placeholder: true,
  },
];
