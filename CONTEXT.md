# Portfolio

A bilingual (English/Arabic) personal site for Bayan Kallash, a freelance AI engineer. It exists to win freelance clients: a business owner should know what Bayan does and how it helps them within seconds, in plain language. Bayan is presented as an AI engineer who designs and builds agentic systems, RAG systems and AI features. Automating office work is one use of that, not the headline. Recruiters are served too, through About, the CV and the Case Studies.

## Language

**Visitor**:
Anyone reading the site. There are two kinds: **Recruiter** and **Client**.
_Avoid_: user, reader

**Recruiter**:
A Visitor screening Bayan for a job.

**Client**:
Someone who hires, or might hire, Bayan for a freelance project. Itqan Consulting is a past Client, and a prospective Client is a Visitor.

**Project**:
Something Bayan built: what it does, who it was for, the stack, and the outcome. Client work and personal work are both Projects. Paid work is also listed under Experience on the About page.

**Featured Project**:
A recent, substantial Project with its own **Case Study** page. Currently the Invoice extractor, the Regulation chat and CV Tailor. A Project gets promoted to Featured when it's bigger or newer than the current ones, and older ones move down to Minor.

**Folio**:
The system Bayan built for Itqan Consulting. It is not a Project itself. It contains two Projects, the Invoice extractor and the Regulation chat, and each of their Case Studies says it is part of Folio.

**Service**:
Something a Client can hire Bayan for. There are three, each with its own animal and paper colour: RAG systems (owl, knows your business), AI agents (octopus, gets things done) and AI features, including whole new apps (chameleon, fits your product). The plain promise comes first and the technical term sits under it.
_Avoid_: capability, feature

**Home page**:
Sells to a Client at a glance: few words, one picture per idea. It is one story told by one hand-drawn line that runs through the page. The line starts as a parrot's chatter (the Client's problem: most AI just talks), becomes the owl, octopus and chameleon, and ends as a paper plane at the contact section. Projects, three short steps and four questions sit in between. It is never built around one Project or one metric: Projects appear as equal cards, and their numbers and details live on their Case Study pages.

**Drawing**:
One continuous line over cut-paper shapes, on dark navy. All of them live in `src/data/art.ts` as points, and `Art.astro` draws them. Each one has to explain its idea without its caption.

**Case Study**:
A short page for one Featured Project covering the problem, the approach, the stack, screenshots and results. It never includes code or a demo when the Client hasn't allowed one.

**Minor Project**:
A Project with one line and external links only, and no Case Study.
_Avoid_: other project, side project

**About**:
The page about Bayan: background, experience, education and training, skills, languages and the CV. The home page only introduces Bayan in one paragraph and links here.