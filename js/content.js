/*
  All page content. Same for every fund.
  [[double brackets]] = a placeholder still to be filled in.
*/
window.CONTENT = {
  /* ---------- 2. My path to investing (oldest first) ----------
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
      text: "Ran the social media and paid advertising campaigns, and handled day-to-day operations.",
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
      date: "2021", kind: "study", track: "edu", short: "she codes",
      role: "Data analysis with Python course",
    },
    {
      date: "2022 – 2023", kind: "work", track: "work", short: "Risk Analyst · Balance",
      role: "Risk Analyst",
      org: "Balance",
      text: [
        "Analysed large-scale financial and transaction datasets to assess fraud and credit risk.",
        "Ran complex analyses and built reporting tools and dashboards.",
      ],
    },
    {
      date: "2023 – current", kind: "work", track: "work", now: true, short: "Data Scientist · Balance",
      role: "Data Scientist and Project Lead",
      org: "Balance",
      text: [
        "Laid the data science foundation at Balance, moving from hard-coded rules to models.",
        "Built an <b>SMB underwriting model</b>, a <b>bank-transaction classification model</b>, and a <b>connection graph</b> that spots fraud with <b>Neo4j</b> graph algorithms.",
        "Took AI tools from prototype to daily use across the risk and data team.",
        'My team won the company’s AI hackathon (<a href="https://lnkd.in/p/d4RV-gY5" target="_blank" rel="noopener noreferrer">see the post</a>).',
      ],
    },
    {
      date: "2026 – current", kind: "community", track: "work", short: "TechGym",
      role: "Operations Team, volunteer",
      org: "TechGym",
      text: "Helping with community events and operations.",
    },
    {
      date: "2026 – current", kind: "work", track: "work", short: "Employer branding · Freelance",
      role: "Employer Branding & Events Freelancer",
      org: 'With <a href="https://www.instagram.com/ofir.lazarov/" target="_blank" rel="noopener noreferrer">Ofir Lazarov</a>',
      text: [
        "Building the employer-brand strategy for a cybersecurity startup: content, events, brand awareness and presence.",
        "Leading events from concept to execution: coordinating stakeholders, vendors, logistics and the whole operation.",
      ],
    },
    {
      date: "2026", kind: "study", track: "edu", short: "Sulis VC",
      role: "Sulis VC Program",
      org: "By Lina Turkin · Cohort 5",
      text: "Gained exposure to venture capital fundamentals, including startup evaluation, investment decision-making, due diligence, fund management, deal structuring and portfolio value creation.",
    },
  ],

  /* ---------- 3. What I believe about investing ---------- */
  worlds: {
    lead: "I don't know where AI takes the startup model.",
    many: "Many small startups?",
    few: "A few big ones?",
    close: "Either way, these five things are what I look at.",
  },
  beliefs: [
    {
      key: "Signal", icon: "signal",
      title: "AI makes building easier, and that creates noise.",
      text: "I used AI to build this portfolio quickly. That same ease means more demos. When I see one, I ask who needs the product and why they would use it.",
    },
    {
      key: "People", icon: "people",
      title: "I pay attention to how founders work with people.",
      text: "I look for how they listen to customers, earn trust, and respond when someone challenges their assumptions.",
    },
    {
      key: "Adaptability", icon: "adapt",
      title: "I value adaptability.",
      text: "I believe startups are here to stay, even as the way they're built and run changes. I want to understand when a founder has changed their mind and what they learned.",
    },
    {
      key: "Founders", icon: "founder",
      title: "I see potential in first-time and repeat founders.",
      text: "I care about how they came to know the problem, especially when they've experienced it firsthand or worked closely with people who have.",
    },
    {
      key: "Network", icon: "network",
      title: "Early on, network and go-to-market can matter more than a product moat.",
      text: "In traditional or specialised markets, trusted relationships can open the door to the first buyers. I look for a credible plan to win the next customers beyond that network.",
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
      id: "thesis", step: "Where I'd invest", title: "Investment thesis", short: "Thesis", icon: "thesis", color: "#E9C75A",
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
        { mark: "yes", label: "The founder", text: "David Sosna co-founded Actimize (sold to NICE for ~$280M) and built Personetics to 130+ banks. He knows how to sell to a conservative industry." },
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
      caption: "An anonymised view of my network: each star is a sector and each point around it is someone I can reach. Close ties sit near the centre, weaker ones farther out. Hover over a point to see a role. Names stay private.",
      sections: [
        { label: "Motivation", text: "When I decided to move into venture capital, I realized that the job I wanted would come through people, not job boards. I needed to grow my network on purpose and reach the people inside VC funds. I knew more people than I thought, but I had no clear picture of who they were, how close we were, or who could introduce me to whom. I built this map so that I would never have to guess who to ask first." },
        { label: "How I built it", text: "I started by setting clear rules for what closeness means:<ul class=\"pj-list\"><li><b>Close:</b> family, close friends and people I work with every day.</li><li><b>Direct:</b> people I know personally and can call or message directly.</li><li><b>Weak ties:</b> people I'm connected to on social networks but don't really know.</li><li><b>Second degree:</b> people I can reach through one of my contacts.</li></ul>Each tie gets a warmth score. Each person also gets a score for how much pull they have inside their organization: a partner opens more doors than an analyst." },
        { label: "Where the data comes from", text: "The map draws on two sources. The first is the connections I wrote down by hand: who's family, who I met over coffee, who passed me on to a colleague after a follow-up chat. The second is a mapping of my social networks. I matched my LinkedIn and Facebook connections, including names written in Hebrew and in English, so that I could tell which online connections are real relationships." },
        { label: "How I use it", text: "I type in the name of a fund, a company or a person. The map returns a ranked list of the people best placed to introduce me: the ones most likely to know the target, and with the warmest tie to me. Behind it, a path-finding algorithm combines the warmth and pull scores to find the strongest route, whether it's one step or through a friend of a friend. Each result shows who to ask and how I know them, so I can turn the answer into a warm intro.<br><br>The map is never finished. Every time I meet someone at an event, a meetup or a conference, I add them with the context of how we met, and their tie moves up from a LinkedIn connection to a real one." },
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
