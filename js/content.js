/*
  All page content. Same for every fund.
  [[double brackets]] = a placeholder still to be filled in.
*/
window.CONTENT = {
  /* ---------- 2. My journey (oldest first) ----------
     text = what I did: one line, or a list for bullet points. HTML links are fine.
     track is "trunk", "sub" (hangs under the trunk), "edu" or "work". now: true marks the current job and opens first. */
  timeline: [
    {
      date: "2011 – 2015", kind: "study", track: "trunk", short: "Brenner · High School",
      role: "Physics, Mathematics and Chemistry majors",
      org: "Brenner Regional High School, Givat Brenner",
    },
    {
      date: "2016 – 2018", kind: "service", track: "trunk", short: "IDF: Combat Medics Commander",
      role: "Combat Medics Commander and Instructor",
      org: "IDF Medical Corps, Bahad 10",
      text: [
        "Medics course, commanders' and instructors' training, and professional training in trauma anatomy and emergency medicine.",
        "Led 3 combat medic courses and was responsible for the soldiers' personal and professional training.",
      ],
    },
    {
      date: "2018", kind: "service", track: "sub", short: "Hadassah training",
      role: "Advanced training at Hadassah",
      org: "Hadassah Ein Kerem Hospital",
      text: "Joined complex surgeries and learned the practice through observation.",
    },
    {
      date: "2019 – 2022", kind: "work", track: "work", short: "Olympus",
      role: "Operations Coordinator (part-time)",
      org: "Olympus",
      text: [
        "Ran the social media and paid advertising campaigns to increase customer engagement.",
        "Managed event budgets, reservations, invoices and day-to-day operations.",
      ],
    },
    {
      date: "2019 – 2023", kind: "study", track: "edu", short: "B.Sc. Mathematics · Majoring in Statistics",
      role: "B.Sc. in Mathematics",
      org: "Tel Aviv University",
      text: "Majoring in Statistics and Operations Research.",
    },
    {
      date: "2020 – 2021", kind: "community", track: "work", short: "Mentor · TAU",
      role: "Student Mentor, ‘Walking Together’ program",
      org: "Tel Aviv University",
      text: "Supported and guided first-semester math students, both academically and socially.",
    },
    {
      date: "2021", kind: "work", track: "work", short: "Teaching assistant · TAU",
      role: "Teaching Assistant",
      org: "Tel Aviv University, Faculty of Engineering",
      text: "Ordinary Differential Equations course.",
    },
    {
      date: "2021", kind: "study", track: "edu", course: true, short: "she codes",
      role: "Data analysis with Python course",
    },
    {
      date: "2022 – 2023", kind: "work", track: "work", short: "Data Analyst · Balance",
      role: "Data Analyst",
      org: "Balance",
      text: [
        "Analysed large-scale financial and transaction datasets to identify trends, assess fraud and credit risk, and support risk decisions.",
        "Ran complex analyses and built reporting tools to improve operational processes, performance monitoring and data-driven decisions.",
      ],
    },
    {
      date: "2023 – current", kind: "work", track: "work", now: true, short: "Data Scientist · Balance",
      role: "Data Scientist and Project Management",
      org: "Balance",
      text: [
        "Laid the data science foundation at Balance, moving from hard-coded rules to ML models.",
        "Led <b>cross-functional projects</b> from identifying business needs to implementation, coordinating Product, Engineering and business stakeholders, <b>defining KPIs</b> and tracking results.",
        "Conducted financial and business research and analysis to <b>assess risk and make recommendations on credit decisions</b>.",
        "Developed predictive models and AI-driven solutions, including an <b>SMB underwriting model</b>, a <b>bank-transaction classification model</b> (96% accuracy), and a <b>connection graph</b> that spots fraud with <b>Neo4j</b> graph algorithms.",
        "Took AI tools from prototype to daily use across the risk and data team.",
        "Built dashboards and presentations to communicate outcomes, business impact and recommendations to technical and non-technical stakeholders.",
        'My team won the company’s AI hackathon (<a href="https://lnkd.in/p/d4RV-gY5" target="_blank" rel="noopener noreferrer">see the post</a>).',
      ],
    },
    {
      date: "2026 – current", kind: "community", track: "work", short: "TechGym",
      role: "Operations Team, volunteer",
      org: "TechGym",
      text: "Managing community events, coordinating professional groups, overseeing event logistics, and supporting community engagement and ongoing initiatives.",
    },
    {
      date: "2026 – current", kind: "work", track: "work", short: "Employer branding · Freelance",
      role: "Employer Branding & Events Freelancer",
      org: 'With <a href="https://www.instagram.com/ofir.lazarov/" target="_blank" rel="noopener noreferrer">Ofir Lazarov</a>',
      text: [
        "Working with cybersecurity startups, tech communities and VCs.",
        "Conducting audience research and building employer-branding strategies, content and campaigns to grow brand awareness.",
        "Leading events from concept to execution: coordinating stakeholders, vendors, logistics and the whole operation.",
      ],
    },
    {
      date: "2026", kind: "study", track: "edu", course: true, short: "Sulis VC",
      role: "Sulis VC Program",
      org: "By Lina Turkin · Cohort 5",
      text: "Gained exposure to venture capital fundamentals, including startup evaluation, investment decision-making, due diligence, fund management, deal structuring and portfolio value creation.",
    },
  ],

  /* ---------- 3. What I believe about investing ---------- */
  worlds: {
    lead: "AI is changing how startups are built.",
    sub: "Small teams working with agents can now build what once took a whole company.",
    bridge: "That could mean",
    many: "Many lean startups?",
    few: "A few giants?",
    both: "Likely both, depending on the market.",
    note: "Every big shift in technology made the market bigger, not smaller, and created work no one could have imagined. I'm curious to see what people invent this time: new roles, new kinds of companies, new ways of working together, while keeping trust and human connection at the core.",
    close: "What I look for",
  },
  beliefs: [
    {
      key: "Signal", icon: "signal",
      title: "AI makes building easier, and that creates noise.",
      text: "I used AI to build this portfolio quickly. That same ease means more demos, so I look for evidence that's harder to fake: repeat usage, willingness to pay, and a clear answer to which budget the product replaces.",
    },
    {
      key: "Trust", icon: "people",
      title: "I pay attention to how founders build trust.",
      text: "I look at how they earn credibility with customers, how closely they listen, and how they respond when their assumptions are challenged.",
    },
    {
      key: "Adaptability", icon: "adapt",
      title: "I value adaptability.",
      text: "Strong founders keep a clear vision but change course when the evidence says so, keeping up with both the technology and what the market needs.",
    },
    {
      key: "Founders", icon: "founder",
      title: "I look for founder–problem fit.",
      text: "First-time or repeat, I care how they came to the problem: they lived it, or worked closely with people who did. In specialised markets, the strongest teams combine deep technical skill with real experience in the industry.",
    },
    {
      key: "Access", icon: "network",
      title: "Early on, access to the market can matter more than a product moat.",
      text: "Go-to-market matters as much as the product, and trusted relationships can secure the first customers. I look for a credible path beyond that network, where early access grows into owned data and a lasting advantage.",
    },
  ],

  /* ---------- Projects: one hexagon each, in this order: market → thesis → company → founder ----------
     Each opens a pop-up with four short parts (why, how, found, next) and, on the side, the deck.
     deck.folder + deck.count: slides saved as 01.jpg, 02.jpg … in that folder (made from the PDF).
       count: 0 shows a placeholder until the slides are added.
     short = a shorter name for the hexagon, when the title doesn't fit.
     visual: "constellation" embeds the network constellation (assets/network/constellation.html), with caption under it.
     hide: true keeps a project off the page (e.g. until the thesis deck is ready). */
  projects: [
    {
      id: "mapping", step: "The market", title: "Market map", icon: "map", color: "#8DB3AA",
      line: "Cybersecurity in the AI era: who the players are, and where the next opportunity is.",
      /* sections replace the four fixed parts for this project: free headings, numbered. */
      sections: [
        { label: "The brief", text: "As part of the SULIS VC Program, we were asked to map a tech market and make an initial investment recommendation." },
        { label: "Why cybersecurity", text: "I had no background in it. It was my way to learn a new field from the ground up." },
        { label: "The process", text: "Market research → mapping the players → a visual market map → the investor's view." },
        { label: "The focus", text: "Sparked by the Binance hack, I chose human identity defense for its urgency and growth potential: rising fraud losses, fast-growing deepfakes and new capital. My pick: Ocean Security." },
      ],
      deck: { folder: "assets/decks/mapping/", count: 7 },
    },
    {
      id: "research", step: "A market in depth", title: "Market research", short: "Market research", icon: "research", color: "#E9C75A",
      line: "Agentic commerce: what happens when the buyer is an AI agent, and where the next opportunity is.",
      sections: [
        { label: "The brief", text: "As part of the SULIS VC Program, we were asked to pick one market and understand it in depth: once through the eyes of a fund investing in it, and once as a founder starting a company in it. No solutions, only problems, trends and the money already in it, in a short deck with a source for every number." },
        { label: "Why agentic commerce", text: "This is where the world is heading. The market signals all point here: Visa, Mastercard, Google and OpenAI are building rails for agents, and regulators are starting to write the rules. There are still open questions and a real trust problem, and that’s exactly what makes it interesting to me." },
        { label: "The process", text: "Problem mapping → the trends behind this moment → startups and repeat investors → the investor’s view. Along the way I kept sharpening the framing until the story held up." },
        { label: "The focus", text: "AI agents already search for shoppers, but only 9% of people have bought through one. The gap is trust: who the agent is, what the person approved, and who pays when it goes wrong. My pick: the liability layer for agent purchases, the one problem with no rule and no funded startup yet." },
      ],
      deck: { folder: "assets/decks/research/", count: 7 },
    },
    {
      id: "thesis", hide: true, /* not ready yet: remove hide to bring it back */ step: "Where I'd invest", title: "Investment thesis", short: "Thesis", icon: "thesis", color: "#E9C75A",
      line: "[[The market]], and why I think now is the time to invest in it.",
      story: {
        why: "[[Why this market: the problem I keep seeing.]]",
        how: "[[How I researched it: data, conversations, what I read.]]",
        found: "[[Where I see the opportunity, in one sentence.]]",
        next: "[[What kind of company I'd look for, and the first question I'd ask its founder.]]",
      },
      deck: { folder: "assets/decks/thesis/", count: 0 },
    },
    {
      id: "case", step: "One company", title: "Case study", icon: "case", color: "#EFC496",
      line: "Part of a sourcing project I did on Israeli companies at the early growth stage (the round after the seed or the Series A).",
      /* funnel: drawn as narrowing bars, top to bottom, ending in the pick. */
      funnel: {
        start: "117 Israeli companies",
        filters: [
          "Timing: seed or Series A 6–15 months ago",
          "Founders who lived the problem",
          "Outside proof: named customers",
          "A less crowded niche",
        ],
        pick: "Sympera AI",
        pickLine: "AI that tells community bankers whom to call, why now, and what to offer.",
      },
      /* mark: "yes" = a reason for the pick, "ask" = an open question. */
      reasons: [
        { mark: "yes", label: "The founder", text: "David Sosna co-founded Actimize (sold to NICE for ~$280M) and built Personetics to 130+ banks. He knows how to sell to a conservative industry, and has the relevant bank connections." },
        { mark: "yes", label: "The traction", text: "Republic Bank of Chicago expanded after its pilot, and First Interstate ($21.4B in deposits) rolled it out." },
        { mark: "yes", label: "Why now", text: "Community banks are losing small-business clients to fintechs, and banks are moving AI from pilots into production. Regulation in the US and Europe is changing too, so there is room for it now." },
        { mark: "ask", label: "The open question", text: "The $10M seed was 20 months ago, with no Series A yet. Is the round close, or are sales slow? That's the first thing I'd ask." },
      ],
      deck: { folder: "assets/decks/case/", count: 5, v: 2 }, /* v: bump when the slides are replaced */
    },
    {
      id: "network", step: "The founder", title: "Network map", icon: "network", color: "#A3CBB2",
      line: "Who I know, and through whom I can reach whom.",
      /* visual: "constellation" embeds assets/network/constellation.html (an anonymised view: roles, no names). */
      visual: "constellation",
      caption: "An anonymised view of my network. Hover over a point to see a role. Names stay private.",
      /* layout: "lines" draws sections as a short ruled list instead of sticky notes. */
      layout: "lines",
      sections: [
        { label: "Motivation", text: "When I began my path into venture capital, I realized that the role I wanted would come through people, not job boards. I knew more people than I thought, but I had no clear picture of who they were, how close we were, or who could introduce me to whom." },
        { label: "How I built it", text: "I sorted every tie by closeness: <span class=\"pj-chips\"><i>Close</i><i>Direct</i><i>Weak</i><i>Second degree</i></span> Each tie gets a warmth score, and each person a score for their pull inside their organization." },
        { label: "The data", text: "Connections I recorded manually (coffee meetings, follow-ups and introductions), cross-referenced with my social media connections." },
        { label: "How I use it", text: "I search for a fund, a company or a person. A path-finding algorithm weighs how warm each tie is and how much pull each person has, and shows me who to ask for an introduction and how I know them. Every new connection I make, at a meetup or a conference, I add to the graph myself." },
      ],
    },
  ],

  /* The four parts of every project pop-up. */
  storyParts: [
    { key: "why", label: "Why this" },
    { key: "how", label: "How I built it" },
    { key: "found", label: "What I found" },
    { key: "next", label: "What I'd do next" },
  ],

  /* ---------- 4. Outside of work ---------- */
  /* Each card flips on hover (tap on mobile). photo: square crop in images/hobbies/. full: the whole photo, opened large on click.
     icon is only drawn while there is no photo. back: a few words, keep it short. */
  hobbiesIntro: "I'm passionate about sport, especially the less obvious kind, and about my family, all four generations of it.",
  hobbies: [
    { title: "Skiing", icon: "⛷️", photo: "images/hobbies/ski.jpg", full: "images/hobbies/full/ski.jpg",
      back: "On skis since I was five. My dad used to be a ski instructor, so I never really stood a chance." },
    { title: "Dancing", icon: "💃", photo: "images/hobbies/dance.jpg", full: "images/hobbies/full/dance.jpg",
      back: "Not professionally, just for the joy of moving to the rhythm of the music." },
    { title: "Yoga Sculpt", icon: "🧘‍♀️", photo: "images/hobbies/yoga.jpg", full: "images/hobbies/full/yoga.jpg",
      back: "Certified teacher. Yoga flows with light hand weights, a high heart rate and loud music." },
    { title: "Agility", icon: "🐕", photo: "images/hobbies/agility.jpg", full: "images/hobbies/full/agility.jpg",
      back: "My dog takes on jumps, tunnels and weave poles while I guide from the side. We train together every week." },
    { title: "Four generations", icon: "👵", photo: "images/hobbies/family.jpg", full: "images/hobbies/full/family.jpg",
      back: "Me, my mom, my grandma and my great-grandma. I love hearing their stories and the wisdom they carry." },
  ],
};
