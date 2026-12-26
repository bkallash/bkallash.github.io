const en = {
  name: 'Bayan Kallash',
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
    title: 'Bayan Kallash · AI tools that take repetitive work off your team',
    headline: 'I build AI tools that take repetitive work off your team.',
    line: 'They read documents, answer questions, and check and sort what comes in. You get a working tool that fits how your team already works.',
    cta: 'Tell me about your task',
    see: 'See what I can build',
    // Everyday work in, finished work out. Each pair comes from a different project on this site.
    pile: [
      { from: 'Scanned receipt', to: 'Checked and logged' },
      { from: 'Policy question', to: 'Answered, with its source' },
      { from: 'Supplier invoice', to: 'In your spreadsheet' },
      { from: 'Form replies', to: 'Sorted by tone' },
      { from: 'Cover letter', to: 'Waiting for your OK', person: true },
    ],
    selected: 'Selected projects',
    allProjects: 'See all projects',
  },

  services: {
    title: 'What I can do for your business',
    items: {
      documents: { name: 'Stop typing documents by hand', line: 'Invoices, receipts, forms and scans go in. Clean, checked data comes out in the format you already use. Your team only looks at what the tool isn’t sure about.' },
      answers: { name: 'Get answers from your own files', line: 'Contracts, policies, manuals, regulations. Your team asks in plain words and gets a short answer that shows exactly where it came from.' },
      workflows: { name: 'Hand over a whole task', line: 'Some work takes several steps: read, compare, write, check. I build AI that does the steps in order and stops for a person’s OK where it matters.' },
      products: { name: 'Launch your own AI product', line: 'Have an idea, or an app that needs AI inside it? I build all of it, from the screens people use to the servers behind them.' },
    },
  },

  process: {
    title: 'How we would work together',
    gets: 'You get',
    steps: [
      { name: 'Find what’s slow', text: 'We map how the work runs today, where time is lost, and what a good result looks like.', get: 'a written brief with the scope, the goals and how we measure success' },
      { name: 'Agree on a plan', text: 'I plan the tool, where AI helps and how it connects to what you already use.', get: 'a plan to approve before anything is built' },
      { name: 'Build in small parts', text: 'Working pieces arrive in short cycles, so you see progress early.', get: 'working software in regular releases' },
      { name: 'Test on your real work', text: 'I run it on your real cases and compare it with where you started.', get: 'results you can check yourself' },
    ],
  },

  faq: {
    title: 'Questions clients ask',
    items: [
      { q: 'What does it cost?', a: 'It depends on the size of the job. The written brief sets out the scope and the price, and nothing is built until you approve it.' },
      { q: 'What if the AI gets something wrong?', a: 'Sometimes it will, so I build for that. When the tool isn’t sure, it asks a person instead of guessing, and answers show their source so anyone can check them.' },
      { q: 'Do I need to know anything about AI?', a: 'No. Show me how the work is done today and I’ll tell you plainly whether AI can help. If it can’t, I’ll say so.' },
      { q: 'Does it work in Arabic?', a: 'Yes. I work in Arabic and English, and two of the projects here were built for Arabic documents.' },
      { q: 'What happens after launch?', a: 'I keep an eye on the tool, fix problems as they show up, and adjust it as your work changes.' },
    ],
  },

  work: {
    title: 'Projects',
    featuredTitle: 'Featured',
    intro: 'Tools I’ve built for client work and on my own. Each page shows what was slow before, what I built, and what changed.',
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
    ask: 'Have a similar task?',
  },

  projects: {
    'invoice-ocr': {
      title: 'Invoice OCR',
      summary: 'Turns scanned supplier invoices into a checked tax spreadsheet.',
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
      summary: 'Answers Saudi tax questions in Arabic, citing the exact article behind every point.',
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
      summary: 'Writes a CV and cover letter for each job, using only facts the person has confirmed.',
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
    bio: [
      'I’m Bayan, an AI engineer working with clients remotely in Arabic and English. I start with the business problem, explain things in plain words, and ship on schedule.',
      'For technical teams: I work on product AI features, RAG and multi‑agent workflows with evaluation, plus the full stack around them, including APIs, interfaces, job queues and failure recovery.',
    ],
    education: 'Education',
    degree: 'B.Sc. Software Development, Islamic University of Gaza',
    courses: 'Also: Advanced Web Development Bootcamp (UCASTI) · SPOCS Agentic AI course',
    built: 'Built with',
    also: 'Also use',
  },

  contact: {
    title: 'What is slowing your team down?',
    line: 'Describe the task in a sentence or two. I’ll tell you plainly whether AI can fix it.',
    subject: 'A task I’d like to hand over',
    message: 'Hi Bayan, the task that takes my team the most time is: ',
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
