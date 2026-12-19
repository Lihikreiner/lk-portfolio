/*
  Section 1, "Why [Fund Name]", is the ONLY part of the site that changes per fund.
  Everything else lives in js/content.js and is the same for every reader.

  To add a fund: copy the "entree" block, give it a short key, and send the link
  as  index.html?fund=<key>   (for example  ?fund=entree).
  With no ?fund= in the address the page shows the "template" block.

  Text wrapped in [[double brackets]] is drawn as a highlighted placeholder,
  so anything still missing is easy to spot.
*/
window.FUNDS = {
  template: {
    name: "[[Fund Name]]",
    greeting: "Hi [[Fund Name]] team,",
    paragraphs: [
      "I'm writing to you specifically because of [[one investment or published view, with a link]].",
      "What interests me about it is [[the part I keep thinking about, in one or two sentences]].",
      "It connects to a question I've explored in my own work: [[the question, and where I ran into it]].",
      "That is why I'd like to work with this team: [[one sentence on what I'd bring and what I'd want to learn]].",
    ],
    source: null,
  },

  entree: {
    name: "Entrée Capital",
    greeting: "Hi Entrée team,",
    paragraphs: [
      "Your job post asks for the person people call to ask \"do you know someone who…?\". That's the part of my work I enjoy most.",
      "One line from your piece <a href=\"https://entreecap.com/blog/building-ai-native-company-2027\" target=\"_blank\" rel=\"noopener noreferrer\">Building an AI-Native Company in 2027</a> stayed with me: \"Labor replacement is a strong value proposition but not a moat.\" I've lived it at Balance. Building our classification tool to 96% accuracy was the fast part. Earning the trust of the people who make credit decisions with it was the slow part.",
      "So when I meet a founder, I listen for how they earn trust and how they'll reach customers beyond their own network. The founder I think you should meet is in my case study below.",
    ],
    source: { label: "Entrée Capital blog, 7 December 2026", url: "https://entreecap.com/blog/building-ai-native-company-2027" },
  },
};
