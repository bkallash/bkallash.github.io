const en = {
  name: 'Bayan Kallash',
  role: 'AI Engineer',
  status: 'Available for freelance projects and remote roles',

  ui: {
    skip: 'Skip to content',
    nav: 'Main',
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    switchTo: 'عربي',
    downloadCv: 'Download CV',
  },

  nav: { services: 'Services', contact: 'Contact' },

  home: {
    title: 'Bayan Kallash · AI engineer for agents, RAG and AI features',
    description: 'AI engineer. I build AI that knows your data, uses your tools and works inside your product: agents, RAG systems and AI features.',
    headline: 'AI is impressive, until you ask it about your business.',
    line: 'I’m Bayan, an AI engineer. I build AI that knows your data, uses your tools and works inside your product.',
    cta: 'Tell me about your project',
    see: 'See how it works',
    selected: 'Here is how that looks in real projects',
    allProjects: 'See all projects',
    who: 'Who you would work with',
    whoLine: 'I’m Bayan. I design the system, build it and stay with it after launch, so you deal with one person from the first message to the finished product.',
    whoMore: 'My experience, education and background',
  },

  // The home page is one story. The hero is step 0; each chapter moves the example conversation one step further.
  story: {
    builds: 'What I build here',
    chapters: [
      { name: 'You have probably seen this before.', text: 'You try an AI tool and it writes beautifully. Then a real question comes in, about your rules, your orders, your customers, and it guesses. So the AI stays a demo and nothing in the business changes.' },
      { name: 'First, it learns your business.', text: 'I connect the AI to your own documents and data. Now it looks things up before it answers and shows where the answer came from. Engineers call this RAG.', builds: 'RAG assistants, search across your documents, reading of scans and PDFs' },
      { name: 'Then it gets to work.', text: 'An answer helps. A finished task helps more. AI agents plan the steps, use your tools and see the job through, alone or as a team. When a decision is yours to make, they stop and ask.', builds: 'AI agents, multi-agent systems, MCP servers and tool connections' },
      { name: 'It moves into your product.', text: 'Your customers never have to open another tab. I build the AI into the app you already run, from the screens to the servers behind them. If there is no app yet, I build that too.', builds: 'AI chat, recommendations, writing feedback, complete web apps' },
      { name: 'And it earns your trust before launch.', text: 'I test it on real questions from your business, find where it falls short and fix that before your customers see it. You launch something you have watched work.', builds: 'test sets, evaluation, system design that recovers from failures' },
    ],
    // The example conversation on the pinned screen.
    alt: 'Example from an online shop. A customer asks to return an order. A generic AI guesses, then a connected AI answers from the shop’s own policy, prepares the return, asks for approval, appears inside the shop’s app, and is tested on real questions.',
    label: 'Example: an online shop',
    field: 'Ask anything',
    question: 'Can I still return my order?',
    guess: 'Most shops accept returns within 30 days. It depends on the shop, so please check their policy.',
    missing: [['Your return policy', 'never read it'], ['Your orders', 'can’t see them'], ['Your app', 'not connected']],
    solved: 'read, source shown above',
    answer: 'Yes. You can return it for free within 14 days of delivery.',
    source: 'Return policy, section 3',
    actions: ['Found the order', 'Delivered 6 days ago, so it qualifies', 'Return label is ready', 'Refund is waiting for your OK'],
    app: 'Your app',
    tests: 'Tested on real questions',
    results: [['Return after 10 days', 'Correct'], ['Return after 20 days', 'Correct'], ['Damaged item', 'Wrong at first, now fixed'], ['Upset customer', 'Handed to a person']],
  },

  process: {
    title: 'What happens after you write to me',
    gets: 'You get',
    steps: [
      { name: 'We find the real problem', text: 'We look at what you want to build or fix, who will use it, and what a good result looks like.', get: 'a written brief with the scope, the goals and how we measure success' },
      { name: 'I design the system', text: 'I work out where AI helps, what data and models it needs, and how it connects to what you have.', get: 'a design to approve before anything is built' },
      { name: 'I build in small parts', text: 'Working pieces arrive in short cycles, so you see progress early.', get: 'working software in regular releases' },
      { name: 'We test on real cases', text: 'I measure the AI against real examples from your work and improve what falls short.', get: 'results you can check yourself' },
    ],
  },

  faq: {
    title: 'Questions clients ask',
    items: [
      { q: 'What are AI agents and RAG?', a: 'An agent is AI that can take steps, such as searching, using a tool or filling in a form, as well as reply. RAG means the AI looks things up in your own documents before it answers, so it can show where the answer came from.' },
      { q: 'I already have an app. Can you add AI to it?', a: 'Yes. AI features usually connect to an existing app through an API, so you don’t need to rebuild it.' },
      { q: 'What does it cost?', a: 'It depends on the size of the job. The written brief sets out the scope and the price, and nothing is built until you approve it.' },
      { q: 'What if the AI gets something wrong?', a: 'Sometimes it will, so I build for that. I test it on real examples before launch, have it ask a person when it isn’t sure, and show the source behind its answers.' },
      { q: 'Do I need to know anything about AI?', a: 'No. Tell me what you want to achieve and I’ll tell you plainly whether AI is the right way to do it. If it isn’t, I’ll say so.' },
      { q: 'Does it work in Arabic?', a: 'Yes. I work in Arabic and English, and two of the projects here were built for Arabic documents.' },
      { q: 'What happens after launch?', a: 'I keep an eye on the system, fix problems as they show up, and adjust it as your needs change.' },
    ],
  },

  work: {
    title: 'Projects',
    featuredTitle: 'Featured',
    intro: 'AI systems and products I’ve built for client work and on my own. Each page shows the problem, how the system works, and the result.',
    minorTitle: 'Smaller builds',
    minor: {
      form: 'Create a form through chat, then review replies with tone analysis and alerts for unusual answers.',
      fluentia: 'English writing coach for B1–C1 learners where seven specialist AI reviewers grade each draft and turn repeated mistakes into named habits to practise.',
      cinematch: 'Movie and TV recommendations with a chat assistant.',
      receiptsnap: 'Expense tool that reads receipts and checks each one against company policy.',
    },
    code: 'Code',
    live: 'Live',
  },

  caseStudy: {
    folio: 'Part of Folio, built for Itqan Consulting',
    inDev: 'In development',
    how: 'How it works',
    person: 'Human step',
    results: 'Results',
    screens: 'Screens',
    stack: 'Stack',
    next: 'Next project',
    zoom: 'Enlarge image',
    close: 'Close',
    ask: 'Have something similar in mind?',
  },

  projects: {
    'invoice-ocr': {
      title: 'Invoice OCR',
      summary: 'Document AI that turns scanned supplier invoices into a checked tax spreadsheet.',
      problem: 'A tax firm typed scanned supplier invoices into a 15-column VAT sheet by hand, spending about 6 hours per batch.',
      rule: 'A value is printed on the invoice, or it stays empty.',
      flow: [
        { step: 'Upload', text: 'A customer’s scanned PDF goes in, keeping every page tied to its page number.' },
        { step: 'Read', text: 'The system reads each page across 14 document types and links every value to its printed text.' },
        { step: 'Group', text: 'Pages join into single invoices using page numbers, totals, and party details.' },
        { step: 'Check', text: 'Checks run on VAT numbers, totals, duplicates, dates, and branch names.' },
        { step: 'Review', text: 'A person resolves only the items flagged by the checks.', person: true },
        { step: 'Export', text: 'Outputs an Excel workbook with complete invoices on one sheet and incomplete ones on another.' },
      ],
      results: [
        { value: '5.7h', label: 'saved per batch', note: 'Down from about 6 hours by hand to 15 min or less' },
        { value: '24×', label: 'faster than manual entry', note: 'At minimum, on the same batch' },
        { value: '3', label: 'error types caught', note: 'Duplicates, wrong VAT math, and conflicting details' },
      ],
      captions: [
        'A stamp covers part of the supplier’s VAT number, so the system flags it for review. All invoices shown are fictional samples.',
        'Every extracted field links back to the printed text and page it came from.',
        'The Excel export: complete invoices on one sheet, incomplete ones on another, with each doubtful cell marked.',
      ],
    },
    'zakat-chat': {
      title: 'Zakat Chat',
      summary: 'RAG assistant that answers Saudi tax questions in Arabic and cites the article behind every point.',
      problem: 'Saudi tax rules live inside long Arabic regulations. A general chatbot answers with confidence and cites nothing.',
      rule: 'Every point cites the article it rests on.',
      flow: [
        { step: 'Ask', text: 'The adviser asks a question in plain Arabic inside a private chat.' },
        { step: 'Search', text: 'The system navigates each regulation’s chapters and articles, then reads matching articles in full.' },
        { step: 'Check amendments', text: 'The system checks related amendments too and marks any repealed text.' },
        { step: 'Answer', text: 'Returns a short ruling, the reasoning behind it, and a citation for every point.' },
        { step: 'Verify', text: 'Every citation opens the article’s exact wording, regulation, and page.', person: true },
      ],
      results: [
        { value: '634', label: 'citable articles', note: 'Each linked to its regulation, page, and edition' },
        { value: '10', label: 'regulations covered', note: 'VAT, Zakat, income tax, excise, real estate, and customs' },
        { value: '6', label: 'search tools', note: 'One shared toolset for the chat and any MCP client' },
      ],
      captions: [
        'Hovering over a citation shows the article’s exact wording, regulation, and page.',
        'Start screen with suggested questions.',
        'A citation opened in full to show the verbatim article text.',
      ],
    },
    'cv-tailor': {
      title: 'CV Tailor',
      summary: 'Works inside Claude, ChatGPT and Gemini to write a CV for each job, using only facts the person confirmed.',
      problem: 'AI chat tools write CVs that sound generic and machine-made, and often add skills, titles, or numbers the person never had. Recruiters spot this quickly, and those claims fall apart in the interview.',
      rule: 'Every line traces back to a fact the person confirmed.',
      flow: [
        { step: 'Connect', text: 'Connect the server inside Claude, ChatGPT, Gemini, or coding agents like Claude Code, Codex, and Gemini CLI, then sign in with Google or GitHub.' },
        { step: 'Build profile', text: 'Share an old CV (PDF, .docx, or text) or talk through past work. The person confirms every fact before it is saved to an isolated private vault that one message can wipe.', person: true },
        { step: 'Check fit', text: 'Paste a job description for an honest fit check showing matched and missing must-haves, with a warning when fit is weak and no fake score.' },
        { step: 'Draft & check', text: 'The user’s AI writes the CV and cover letter using plain-wording guides. Every line cites a saved fact; the server rejects unknown citations and numbers not in those facts, and flags em dashes or overlong sentences for a rewrite.' },
        { step: 'Export', text: 'The server builds a .docx keeping the person’s own fonts and layout, or using an ATS-friendly starter template. The person downloads it and can save it as a PDF.', person: true },
      ],
      results: [
        { value: '0', label: 'invented facts', note: 'Every line cites a saved fact; the server rejects uncited lines and any number not in those facts' },
        { value: '0', label: 'em dashes or buzzwords', note: 'Writing guides keep words plain and everyday, and the server flags em dashes and long sentences for a rewrite' },
        { value: '3', label: 'AI ecosystems', note: 'Works inside Claude, ChatGPT, and Gemini, plus coding agents' },
      ],
      captions: [
        'A job ad goes in, a CV and cover letter come out, and every claim about the person traces back to a fact they confirmed. The people and companies shown are made up.',
      ],
    },
  },

  about: {
    title: 'About',
    headline: 'Hi, I’m Bayan.',
    intro: [
      'I’m an AI engineer from Palestine. I design and build agentic systems, RAG systems and AI features for clients, working remotely in Arabic and English.',
      'I build the AI and the software around it: the backend, the database, the screens people use. That means one person can take your idea from the first sketch to a working product.',
      'I have one rule that runs through my projects: AI should show where its answer came from, and leave a gap when it doesn’t know.',
    ],
    experience: 'Experience',
    jobs: [
      { name: 'AI Engineer, freelance', place: 'Itqan Consulting, Jeddah, Saudi Arabia', when: 'Sep 2026 to now', text: 'I designed and built Folio, an AI system for a consulting firm. It reads scanned invoices, sends doubtful ones to a person, and answers staff questions about Saudi tax rules in Arabic with the source beside each point.', projects: ['invoice-ocr', 'zakat-chat'] },
      { name: 'My own AI products', place: 'Personal projects', when: '', text: 'I build products of my own to try ideas end to end: a CV writer that works inside Claude, ChatGPT and Gemini, a writing coach with seven AI reviewers, and smaller tools for forms, films and receipts.', projects: ['cv-tailor'] },
    ],
    education: 'Education and training',
    studies: [
      { name: 'B.Sc. Software Development', place: 'Islamic University of Gaza', when: 'Sep 2022 to now', text: 'Average of 90.57%, in the top 3 of my class. Software architecture, data structures, algorithms, databases and web engineering.' },
      { name: 'Agentic AI, specialised track', place: 'SPOCS', when: 'Jul 2025 to Oct 2026', text: 'How to design AI agents, connect them to tools, make several work together, and measure how well they do.' },
      { name: 'Advanced Laravel Bootcamp', place: 'UCAS Technology Incubator (UCASTI)', when: 'May 2026 to now', text: 'Full-stack web development: databases, sign-in, APIs and deployment.' },
    ],
    skills: 'Skills',
    built: 'Built with',
    also: 'Also use',
    languages: 'Languages',
    languageList: 'Arabic (native), English (C1)',
  },

  contact: {
    title: 'Let’s build the AI that knows your business.',
    line: 'Tell me the idea or the problem in a sentence or two. I’ll tell you plainly whether AI is the right fit.',
    subject: 'An AI project',
    message: 'Hi Bayan, I have an AI project in mind: ',
    email: 'Email',
    whatsapp: 'WhatsApp',
    whatsappValue: 'Send a message',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    upwork: 'Upwork',
    upworkValue: 'Hire me',
  },
};

export default en;
