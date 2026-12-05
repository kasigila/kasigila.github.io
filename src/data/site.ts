export const profile = {
  name: "Karen Marie Kasigila",
  location: "London, Ontario",
  email: "kkasigil@uwo.ca",
  linkedin: "https://www.linkedin.com/in/karenmariekasigila",
  github: "https://github.com/kasigila",
  resume: "/Karen_Marie_Kasigila_Resume.pdf",
  lede: "Master of Data Analytics candidate at Western University, in the Finance, Banking and Insurance stream. Search Product Tester at Google, with data experience across banking, health, and climate finance.",
  availability:
    "Available for a Summer 2027 co-op or internship (May to August 2027), and for full-time roles starting May 2027, in Canada.",
};

export const metrics = [
  { value: "25%", label: "Monitoring accuracy", detail: "Ifakara Health Institute" },
  { value: "25%", label: "Funding-model accuracy", detail: "Sustainable Solutions for Africa" },
  { value: "20%", label: "Faster credit-risk reports", detail: "NMB Bank" },
  {
    value: "2nd place winner",
    label: "Data for Good hackathon",
    detail: "J.P. Morgan Chase & Co., Dallas",
  },
];

export const ventures = [
  {
    name: "Africa Climate Finance",
    role: "Director & partner",
    href: "https://climatefinance.co.tz",
    linkLabel: "climatefinance.co.tz",
    place: "Tanzania",
    body: "We work with smallholder farmers, cooperatives, and small businesses in Tanzania on climate finance. We run financial literacy training, lend through a microfinance practice licensed by the Central Bank of Tanzania, and do the modelling and risk work for funding proposals. In January 2026 we trained more than 280 women in Isajilo Ward, Rungwe. Two proposals in the public pipeline come to US$1.7 billion.",
  },
  {
    name: "Mbeya Avocados",
    role: "Director & partner",
    href: "https://mbeyaavocados.co.tz",
    linkLabel: "mbeyaavocados.co.tz",
    place: "Mount Rungwe, Tanzania",
    body: "We buy avocados from individual growers and grower groups around Mount Rungwe and sell the fruit on. The company is run as a green business.",
  },
];

export const projects = [
  {
    name: "VitaConnect",
    role: "Remote diagnostics prototype · Python, Flask",
    place: "ImaraCare",
    body: "Getting a health assessment can mean a long trip to the nearest clinic. VitaConnect is a remote diagnostics prototype: a simulated device sends in vital-sign readings, and a rule-based symptom triage engine sorts each case into emergency, urgent, routine, or self-care, then points people to clinics and telemedicine options.",
    links: [
      { label: "Live demo", href: "https://kasigila.github.io/VitaConnectProject/" },
      { label: "Code on GitHub", href: "https://github.com/kasigila/VitaConnectProject" },
    ],
  },
  {
    name: "Credit Risk Scorecard",
    role: "Credit risk modelling · Python, SQL, scikit-learn",
    place: "Banking analytics",
    body: "Lenders need a consistent, explainable way to judge loan applications. I built a bank-style scorecard on public loan data: SQL analysis of the portfolio first, then a logistic regression default model, with a cutoff trade-off analysis showing what each approval threshold gains and costs.",
    links: [
      { label: "Code on GitHub", href: "https://github.com/kasigila/credit-risk-scorecard" },
    ],
  },
  {
    name: "Trajectory",
    role: "Forecasting app · TypeScript",
    place: "Personal project",
    body: "Most body-weight forecasts hand you one static number. Trajectory is a browser-only app that implements the published Hall dynamic model, so the forecast responds to the inputs and everything stays on the user's own device.",
    links: [
      { label: "Open the app", href: "https://kasigila.github.io/trajectory/" },
      { label: "Code on GitHub", href: "https://github.com/kasigila/trajectory" },
    ],
  },
  {
    name: "Compass Connect",
    role: "J.P. Morgan Data for Good · 2nd place",
    place: "Dallas · April 2025",
    body: "The Concilio in Dallas needed to see where need is concentrated and keep track of the clients it serves. Our hackathon team built a geospatial dashboard of Dallas ZIP codes, coloured by income and assistance needs, and Compass Connect, a client platform for The Concilio's staff.",
    links: [
      { label: "Open the map", href: "https://dallas-zip-insight-map.vercel.app" },
      { label: "Open the tracker", href: "https://concilio-compass-connect.vercel.app" },
    ],
  },
];

export const leadership = [
  {
    title: "Onyx Scholar",
    org: "Onyx Initiative",
    when: "Nov 2026 - Present",
    where: "Toronto, Ontario",
    points: [
      "Selected for the Onyx Scholars Program, which supports Black Canadian post-secondary students and recent graduates launching corporate careers, with coaching, mentorship, and networking.",
    ],
  },
  {
    title: "Director & Partner, Director of Data Science",
    org: "Africa Climate Finance",
    when: "Current",
    where: "Tanzania",
    points: [
      "Direct the firm with my partners. I lead the data work, financial modelling, and risk analysis behind our funding proposals, and we run financial literacy training in the communities we work with.",
    ],
    href: "https://climatefinance.co.tz",
  },
  {
    title: "Founder",
    org: "KasiTech and ImaraCare",
    when: "Current",
    where: "London, Ontario",
    points: [
      "Founded KasiTech, my technology venture, and ImaraCare, the remote diagnostics platform behind the VitaConnect prototype.",
    ],
  },
  {
    title: "PR Chair",
    org: "Black Student Christian Forum",
    when: "Andrews University",
    where: "Berrien Springs, Michigan",
    points: [
      "Ran public relations for the forum, a student community at Andrews.",
    ],
  },
  {
    title: "Student Mentor",
    org: "Andrews University",
    when: "Andrews University",
    where: "Berrien Springs, Michigan",
    points: [
      "Mentored fellow students at Andrews alongside my studies.",
    ],
  },
];

export const experience = [
  {
    title: "Search Product Tester",
    org: "Google",
    when: "Jun 2026 - Present",
    where: "Mountain View, California",
    points: [
      "Test pre-release Search and AI products for usability before they ship.",
      "Analyse AI output quality, and work with product and UX teams on what the testing turns up.",
    ],
  },
  {
    title: "Data Scientist Intern",
    org: "Ifakara Health Institute",
    when: "Jun 2025 - Aug 2025",
    where: "Dar es Salaam, Tanzania",
    points: [
      "Analysed malaria and community-health data in Python, SQL, and Pandas.",
      "Built dashboards that improved monitoring and reporting accuracy by 25%.",
    ],
  },
  {
    title: "Data for Good Hackathon (2nd Place)",
    org: "J.P. Morgan Chase & Co.",
    when: "Apr 2025",
    where: "Dallas, Texas",
    points: [
      "Finished second with a team building tools for The Concilio, a Dallas nonprofit.",
      "Built a geospatial dashboard (React, Node.js, Mapbox) and the Compass Connect client platform.",
    ],
    href: "https://dallas-zip-insight-map.vercel.app",
  },
  {
    title: "Climate Finance Strategist Intern",
    org: "Sustainable Solutions for Africa",
    when: "Jun 2024 - Aug 2024",
    where: "Lomé, Togo",
    points: [
      "Led design work on Namibia's Climate Finance Strategy.",
      "Built financial models in Excel and Python that increased accuracy by 25%, and senior policymakers adopted the reports.",
    ],
  },
  {
    title: "Data Scientist Intern",
    org: "NMB Bank Plc",
    when: "May 2023 - Aug 2023",
    where: "Dar es Salaam, Tanzania",
    points: [
      "Automated credit-risk pipelines in Python and SQL, cutting report time by 20%.",
      "Built loan-default predictive models for SME lending and Tableau dashboards for the portfolio.",
    ],
  },
  {
    title: "Director & Partner, Director of Data Science",
    org: "Africa Climate Finance",
    when: "Ongoing",
    where: "Tanzania",
    points: [
      "Do the financial modelling and risk work behind the firm's funding proposals.",
      "Run financial literacy training with the communities the firm works with.",
    ],
    href: "https://climatefinance.co.tz",
  },
];

export const education = [
  {
    school: "University of Western Ontario",
    credential: "Master of Data Analytics",
    detail: "Finance, Banking & Insurance stream",
    when: "Graduating August 2027",
    where: "London, Ontario",
  },
  {
    school: "Andrews University",
    credential: "Bachelor of Science in Data Science",
    detail: "Minor in Innovation & Entrepreneurship",
    when: "May 2026",
    where: "Berrien Springs, Michigan",
  },
];

export const skillGroups = [
  { group: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript"] },
  {
    group: "Analysis and ML",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Predictive modelling",
      "Statistical analysis",
      "A/B testing",
    ],
  },
  { group: "Visualisation", items: ["Tableau", "Power BI", "Matplotlib"] },
  { group: "Tools", items: ["Excel", "Flask", "Git", "Figma", "MySQL"] },
];
