/* ============================================================
   BLOG DUMMY DATA — local, no backend/CMS.
   Swap this file for a real API/CMS later without touching
   blog-render.js's rendering logic (it only reads BLOG_DATA).
   ============================================================ */

const AUTHOR = {
  name: 'Graviens Jorgh',
  role: 'Web Developer & Technology Consultant',
  bio: 'I build web products and advise teams on the systems behind them — mostly Node.js/TypeScript backends, React front-ends, and the architecture decisions that determine whether a codebase is still pleasant to work in two years from now.',
  email: 'graviens.jorgh@gmail.com',
  telegram: 'https://t.me/gantengp',
  telegramHandle: '@gantengp',
  initials: 'GJ',
};

const CATEGORIES = [
  { slug: 'software-engineering', name: 'Software Engineering', desc: 'Craft, process, and the day-to-day work of writing software that lasts.' },
  { slug: 'web-development', name: 'Web Development', desc: 'Building for the browser — from first commit to production traffic.' },
  { slug: 'saas', name: 'SaaS', desc: 'Notes from building and running subscription software products.' },
  { slug: 'ai', name: 'AI', desc: 'Where AI tooling actually helps in real engineering work, and where it doesn\u2019t.' },
  { slug: 'backend', name: 'Backend', desc: 'APIs, data, and the infrastructure that keeps a product standing up.' },
  { slug: 'frontend', name: 'Frontend', desc: 'Interfaces, performance, and the details users actually feel.' },
  { slug: 'system-design', name: 'System Design', desc: 'How systems are shaped to survive growth, failure, and change.' },
  { slug: 'technology-consulting', name: 'Technology Consulting', desc: 'What it looks like to advise teams from the outside, honestly.' },
];

/* content written in first person as the site owner — practitioner
   voice, concrete details, no generic "believe in yourself" filler */
const ARTICLES = [
  {
    slug: 'developer-career-notes',
    title: 'Developer Career Notes: What Changed When AI Tools Joined the Team',
    category: 'ai',
    date: '2026-07-10',
    excerpt: 'A year in, AI coding assistants haven\u2019t replaced the thinking part of the job \u2014 they\u2019ve just made it obvious how much of my time used to go to typing, not deciding.',
    content: `
      <p>I started using an AI coding assistant seriously about fourteen months ago, mostly out of skepticism. I wanted to know whether it would actually change how I work or just be a faster autocomplete. A year on, my honest answer is: it changed less than the hype suggested, and more than I expected \u2014 just not in the places I predicted.</p>

      <h3>What it's actually good at</h3>
      <p>The clearest win is boilerplate and translation work \u2014 turning a Postgres schema into TypeScript types, writing the fortieth CRUD endpoint of a project, converting a class component to hooks. None of that requires judgment, and it used to eat real hours. Handing it off freed up time for the parts of the job that do require judgment: deciding what the schema should look like in the first place.</p>
      <p>It's also become my rubber duck with a memory. When I'm stuck on a bug, describing the symptom out loud (or in a prompt) forces me to organize what I actually know, and the model's response \u2014 right or wrong \u2014 usually sharpens my own thinking faster than staring at the stack trace alone.</p>

      <h3>Where it quietly costs you</h3>
      <p>The failure mode I've watched junior developers fall into isn't laziness, it's skipped struggle. There's a kind of understanding that only comes from wrestling with a problem for twenty minutes before it clicks, and if you let a model hand you the answer on minute two, you get code that works but a model that never formed in your head. Six months later you can't debug it, because you never really owned it.</p>
      <p>I've made a personal rule: I don't accept a suggestion I can't explain. If I can't say why a line of generated code does what it does, I rewrite it slower, by hand, until I can. It's slightly less efficient in the moment and considerably more efficient over the life of the project.</p>

      <blockquote>The tool is fast at producing code. It is not fast at producing understanding. Those used to be the same thing by default \u2014 now you have to deliberately keep them attached.</blockquote>

      <h3>How the job itself shifted</h3>
      <p>The ratio of my week has moved. Less time typing syntax, more time on the things a model still can't do for me: talking to a client about what "fast enough" actually means for their business, deciding whether a feature belongs in this service or a new one, reviewing a generated diff with the same suspicion I'd apply to a stranger's pull request. Code review got more important, not less \u2014 I review AI-assisted code the way I'd review a very fast, very confident junior engineer's work: assume competence, verify everything.</p>
      <p>If you're earlier in your career and wondering whether this makes the job less valuable to learn, I'd say the opposite. The parts of the job that are getting automated were never the parts that made someone a senior engineer. The judgment, the architecture calls, the ability to say "this will bite us in eight months" \u2014 that's still entirely human work, and it's the part I'd focus on building first.</p>
    `,
  },
  {
    slug: 'improving-user-experience',
    title: 'Improving User Experience: The Fixes That Actually Moved the Numbers',
    category: 'frontend',
    date: '2026-06-24',
    excerpt: 'Most UX advice is vague. Here are the specific, boring changes across three client projects that measurably reduced drop-off \u2014 and the ones that didn\u2019t matter as much as I expected.',
    content: `
      <p>"Improve the UX" is one of the most common lines in a project brief, and one of the least actionable until you break it into things you can actually measure. Across a handful of client projects this year, a few specific changes consistently moved the needle. A few things I expected to matter didn't.</p>

      <h3>What actually worked</h3>
      <p>Perceived load time beat actual load time. On a dashboard for a logistics client, the API response hadn't gotten faster, but adding skeleton screens instead of a blank page during the fetch reduced the bounce rate on that view by a noticeable margin. Users don't experience milliseconds, they experience uncertainty \u2014 removing the uncertainty mattered more than shaving the request.</p>
      <p>Form errors inline, not on submit. Moving validation to fire as the user leaves a field, with a specific message instead of "invalid input", cut form abandonment on a signup flow meaningfully. The fix wasn't clever, it was just correctly scoped: tell people what's wrong the moment it's wrong, not after they've filled out six more fields.</p>
      <p>Reducing the number of decisions per screen, not the number of screens. I used to think fewer steps in a flow was always better. On one onboarding flow, collapsing five short steps into one long form actually increased drop-off, because the single screen felt heavier even though it required the same input. Splitting it back into steps with a visible progress indicator recovered the completion rate.</p>

      <h3>What mattered less than I expected</h3>
      <p>Micro-animations, in isolation, barely moved anything I could measure. They make a product feel more polished in a demo, but users mid-task don't linger to appreciate an easing curve \u2014 they want the thing to respond. I still use them, but I stopped treating them as a UX lever and started treating them as a taste decision.</p>
      <p>Full redesigns of already-functional flows. Twice this year I talked a client out of a visual overhaul of a page that was converting fine, and instead we fixed three specific friction points on it. Cheaper, faster, and the numbers moved in weeks instead of a quarter.</p>

      <h3>How I approach it now</h3>
      <p>Before touching a design, I want a funnel with real drop-off numbers attached to it, and a hypothesis for why each drop happens \u2014 confusion, distrust, effort, or a technical failure. "Users don't like it" isn't a hypothesis you can fix; "users can't tell if the button submitted" is. Most of what people call UX work is actually diagnosis work, and the interface change at the end is usually smaller and more boring than the discussion that led to it.</p>
    `,
  },
  {
    slug: 'building-saas-products',
    title: 'Building SaaS Products: What Breaks Between MVP and First Real Customer',
    category: 'saas',
    date: '2026-06-02',
    excerpt: 'The gap between a working demo and software someone pays for monthly is mostly invisible in the demo. Billing, permissions, and support are the real product.',
    content: `
      <p>Building the first version of a SaaS product is the easy part. It's the part every tutorial covers, the part that fits in a weekend, the part that feels like progress. The gap between that and a product someone pays for every month, and keeps paying for, is where most of the real engineering happens \u2014 and almost none of it is visible in a demo.</p>

      <h3>Billing is a feature, not an integration</h3>
      <p>Wiring up a payments provider takes an afternoon. Handling what happens when a card fails on renewal, when a customer wants to upgrade mid-cycle and expects a fair proration, when a subscription needs to pause instead of cancel, when a chargeback comes in \u2014 that's weeks of edge cases, and customers notice every one you get wrong. I've come to treat the billing state machine as core product logic, reviewed and tested with the same rigor as the feature people are actually paying for, because a billing bug doesn't just cost revenue, it costs trust immediately.</p>

      <h3>Permissions get complicated faster than you'd think</h3>
      <p>Most MVPs launch with a single user role. The moment a second person from the same company signs up, you need an account model, and the moment a customer asks "can I give my contractor read-only access to just one project", your simple owner/member split isn't enough. I now build a basic roles-and-scopes structure from day one, even with only one role in use, because retrofitting permissions onto data models and API routes that assumed a single owner is genuinely painful \u2014 far more painful than the small upfront cost of doing it properly.</p>

      <h3>Support load is a design input</h3>
      <p>Every ambiguous state in your product \u2014 a stuck import, an unclear error, a settings page that doesn't explain what a toggle does \u2014 becomes a support ticket at scale, and support tickets are the slowest, most expensive way to close a UX gap. On one project, adding clear, specific error messages to a data import feature cut related support volume by more than half. Nobody asked for "better error messages" as a feature; they asked why their import failed, over and over, until we fixed the message instead of hiring someone to answer the question.</p>

      <blockquote>The MVP proves the idea works. Everything after that proves the business can survive contact with real customers, real edge cases, and real churn risk.</blockquote>

      <h3>What I'd tell someone starting today</h3>
      <p>Build the thinnest version of the core feature you can, but don't skip account structure, basic audit logging, and a billing state machine that handles failure paths \u2014 those three things are disproportionately expensive to add later and disproportionately cheap to get right early. Everything else, including the UI polish, can genuinely wait until you have customers telling you what to polish.</p>
    `,
  },
  {
    slug: 'technical-decisions-behind-projects',
    title: 'The Technical Decisions Nobody Sees Behind Client Projects',
    category: 'technology-consulting',
    date: '2026-05-14',
    excerpt: 'Clients evaluate a project by what they can see. The decisions that determine whether it survives the next two years are almost always the ones they never notice.',
    content: `
      <p>When I'm brought in to consult on a project, whether that's a greenfield build or a rescue job on something that's already struggling, the client almost always evaluates the work by what's visible: does it look right, does it feel fast, did we hit the deadline. The decisions that actually determine whether the thing survives the next two years are usually invisible to them, and I've learned to talk about them explicitly rather than assume the value speaks for itself.</p>

      <h3>Saying no to the framework of the month</h3>
      <p>I get asked, fairly often, to use whatever technology a client's team read about last week. Sometimes it's the right call. More often, the honest answer is that a boring, well-understood stack will get them to launch faster and let them hire for it more easily than something newer and less proven. I've turned down "let's use the brand new framework" requests more than once, and every time, the reasoning I gave was about hiring pool and long-term maintainability, not personal preference \u2014 that's usually the argument that actually lands with a founder who's thinking about runway.</p>

      <h3>Where I spend the "invisible" budget</h3>
      <p>On almost every project, I insist on a slice of the budget going toward things a client will never directly see: a CI pipeline that actually blocks bad deploys, structured logging so an incident at 2am takes twenty minutes to diagnose instead of three hours, and a staging environment that mirrors production closely enough to trust. None of that shows up in a demo. All of it shows up the first time something breaks in production, which is not a matter of if.</p>
      <p>I frame this to clients directly as insurance, priced explicitly, rather than bundling it invisibly into estimates. It's an easier conversation than it sounds \u2014 most non-technical founders understand insurance, and framing infrastructure work that way gets buy-in faster than talking about "technical debt", which tends to sound abstract and skippable.</p>

      <h3>Knowing when to recommend less</h3>
      <p>The consulting engagements I'm proudest of aren't the ones where I built the most. On a recent project, a client asked for a custom admin dashboard; after mapping their actual workflow, I recommended a well-configured off-the-shelf admin tool instead, saving them roughly six weeks of build time they could spend on the product itself. Recommending less work, when it's genuinely the right call, is the fastest way I know to earn the trust that makes the harder recommendations land later.</p>

      <blockquote>A consultant's real product isn't code. It's judgment, delivered honestly enough that the client trusts the next recommendation without needing to re-litigate it.</blockquote>
    `,
  },
  {
    slug: 'designing-scalable-applications',
    title: 'Designing Scalable Applications: Scale for the Load You Actually Have',
    category: 'system-design',
    date: '2026-04-22',
    excerpt: 'Most scaling problems I\u2019ve seen weren\u2019t caused by too little architecture. They were caused by architecture built for a scale the product never reached.',
    content: `
      <p>"Will this scale?" is the question I get asked most often on new projects, usually before the product has a single real user. It's a reasonable instinct, but I've come to think the more dangerous failure mode isn't under-building for scale \u2014 it's over-building for a scale the product may never actually reach, and paying the complexity tax for years in the meantime.</p>

      <h3>Design for the next order of magnitude, not the fifth one</h3>
      <p>A useful rule I picked up from a former colleague: design your system to comfortably handle ten times its current load, not a thousand times. At ten times, you can usually reason about the bottlenecks concretely \u2014 this query gets slow, this queue backs up, this service needs a second instance. At a thousand times, you're guessing, and guesses tend to produce architecture that's expensive to build and wrong about where the actual pressure will land.</p>
      <p>I've seen teams introduce a full microservices split, a message bus, and multi-region deployment for a product doing a few hundred requests a day, because "we need to be ready to scale." The readiness cost real velocity for eighteen months, and the traffic that would have justified it never arrived \u2014 partly because the team spent that runway on infrastructure instead of the product.</p>

      <h3>The parts that are actually worth over-engineering</h3>
      <p>Scale isn't the only reason to build something robust early. Your data model and your API contracts are expensive to change once other things depend on them, regardless of traffic volume, so those are worth extra care from day one even at low scale. A clean, well-normalized schema and a versioned API cost little extra upfront and save enormous pain later, independent of whether you ever hit "real" scale.</p>
      <p>Statelessness in your application layer is similarly cheap to build in from the start and expensive to retrofit. Whether or not you ever need to run five instances of a service, writing it as if you might costs almost nothing extra and removes a whole category of "why does this only work with exactly one server running" bugs.</p>

      <h3>How I actually approach it now</h3>
      <p>I ask what's cheap to add later versus what's expensive to add later, and I spend the up-front effort on the expensive-to-retrofit list, regardless of current scale: data model, API contracts, statelessness, and observability. Horizontal scaling infrastructure, caching layers, and service splits go on the "add when the metrics tell you to" list. That ordering has served every project I've worked on better than trying to predict traffic a founder themselves usually can't predict either.</p>
    `,
  },
  {
    slug: 'building-better-software-systems',
    title: 'Building Better Software Systems: Notes on the Boring Habits That Compound',
    category: 'software-engineering',
    date: '2026-03-30',
    excerpt: 'The projects that stayed pleasant to work in two years later didn\u2019t have anything exotic going on. They just kept a few boring habits nobody skipped.',
    content: `
      <p>I've now worked on enough codebases, mine and other people's, to notice a pattern: the ones that were still pleasant to work in two years after launch rarely had anything clever going on architecturally. They just kept a handful of boring habits consistently, from the first commit, without letting them slide under deadline pressure.</p>

      <h3>Small pull requests, reviewed the same day</h3>
      <p>This sounds like process trivia, but it changes the actual quality of the code. A five-hundred-line pull request gets a rubber-stamp review, because genuinely reading five hundred lines carefully takes longer than most people will admit to spending. A fifty-line pull request gets read properly, and problems get caught while they're still cheap to fix. On every team I've worked with that shipped consistently clean code, PR size discipline was the unglamorous reason why.</p>

      <h3>Naming things for what they do, not how they're built</h3>
      <p>I've stopped naming functions and services after their implementation \u2014 <code>redisCache</code>, <code>postgresUserStore</code> \u2014 and started naming them after their responsibility \u2014 <code>sessionStore</code>, <code>userRepository</code>. It seems cosmetic until you need to swap the implementation, and half the codebase's names are lies about what's actually running underneath. Good naming isn't about being clever; it's about the name staying true after the implementation changes.</p>

      <h3>Writing the failure path first, not last</h3>
      <p>The habit that's saved me the most production incidents: when I write a new piece of logic, I write down what happens when the network call times out, when the input is malformed, when the downstream service is down \u2014 before I write the happy path. It's tempting to build the feature that works and bolt error handling on afterward, but that ordering produces error handling that's an afterthought in practice, not just in code review comments.</p>

      <blockquote>None of these habits are interesting enough to put in a conference talk. They're also the actual difference between a codebase people dread touching and one they don't.</blockquote>

      <h3>Tests that describe behavior, not implementation</h3>
      <p>Tests that assert on internal function calls break every time you refactor, even when the behavior hasn't changed \u2014 and a test suite that breaks on harmless refactors trains people to stop trusting it, which is worse than having no tests at all. I write tests against observable behavior: given this input, this is the output or side effect. It's slightly harder to write well, and it's the difference between a test suite that catches real regressions and one that's just noise people learn to ignore.</p>
    `,
  },
  {
    slug: 'why-good-architecture-matters',
    title: 'Why Good Architecture Matters: A Postmortem on the Backend I Had to Rebuild',
    category: 'backend',
    date: '2026-03-05',
    excerpt: 'A client hired me to add features to their backend. Six weeks in, I was rebuilding it instead \u2014 here\u2019s exactly what made the original unworkable, and what I\u2019d do differently as the original author.',
    content: `
      <p>A client came to me wanting new features added to their backend. Six weeks into the engagement, I was rebuilding large parts of it instead, because every new feature request was taking three to four times longer than it should have. This is what was actually wrong, in specific terms, not the usual vague "the architecture was bad."</p>

      <h3>Business logic lived in the route handlers</h3>
      <p>Every Express route in the codebase contained the full logic for that endpoint: validation, database queries, third-party API calls, and response formatting, all inline. It worked, right up until two different endpoints needed to share a rule \u2014 at which point that rule got copy-pasted, and the two copies drifted apart within a month. Extracting a proper service layer, where business logic lives independent of the HTTP layer, was most of the rebuild, and it's the single change that made the codebase maintainable again.</p>

      <h3>One database, no clear ownership boundaries</h3>
      <p>Every table was queried directly from wherever it was convenient, across the whole codebase. There was no concept of "this data belongs to this module, go through its interface to touch it." The result was that changing a column's meaning meant grepping the entire codebase and hoping you found every usage. I introduced module boundaries with explicit interfaces between them \u2014 not a full microservices split, just enforced ownership within a single service \u2014 and that alone made schema changes something a developer could do confidently instead of nervously.</p>

      <h3>No idea what "done" meant for an error</h3>
      <p>Errors were caught inconsistently: some places logged and swallowed them, some let them crash the process, some returned a generic 500 with no detail. Debugging a production issue meant guessing which of the three patterns was in play for that specific code path. Standardizing on one error-handling strategy across the whole backend, with structured logging attached to every thrown error, cut incident diagnosis time from hours to minutes on the first real outage after the rebuild.</p>

      <h3>What good architecture actually bought them</h3>
      <p>None of this was exotic engineering. It was applying fairly standard separation-of-concerns principles that the original build had skipped under deadline pressure, probably reasonably, given an early-stage timeline. The lesson I took from it wasn't "always build it right the first time" \u2014 sometimes shipping fast and messy is the correct call for a startup validating an idea. It's that you should know which corners you're cutting, and revisit them deliberately once the product proves it needs to last, rather than discovering the cost six months later during a feature request that should have taken a day.</p>
    `,
  },
  {
    slug: 'lessons-from-building-real-projects',
    title: 'Lessons From Building Real Projects, Not Side Projects',
    category: 'web-development',
    date: '2026-02-11',
    excerpt: 'Side projects taught me syntax. Client projects with real deadlines, real users, and real money on the line taught me almost everything else.',
    content: `
      <p>I learned most programming languages and frameworks from side projects, the way most developers do. But the lessons that actually changed how I work came from projects with a paying client, a real deadline, and real users who'd complain directly to me if something broke. A few of those lessons stuck harder than anything from a tutorial.</p>

      <h3>Requirements are a starting position, not a spec</h3>
      <p>Early in my freelance work, I'd build exactly what was written in the brief, then be surprised when the client wasn't happy with something technically correct. What I hadn't learned yet was that a written brief is the client's best attempt at describing a problem they may not fully understand themselves. Now I treat the first draft of requirements as a conversation starter, and I build the smallest possible version of a feature early specifically so the client can react to something real instead of a document \u2014 reactions to a working prototype are almost always more honest and more useful than reactions to a spec.</p>

      <h3>"Done" includes deployment, monitoring, and a handoff</h3>
      <p>A side project is done when it runs on my machine. A client project isn't done until it's deployed somewhere reliable, someone gets alerted if it goes down, and the client's team understands enough to not be helpless without me. I used to treat deployment as an afterthought; now I scope it into every project from the start, because the gap between "works on my laptop" and "runs unattended in production" is where a huge amount of real engineering work actually lives, and skipping it in the estimate is how projects run over budget.</p>

      <h3>Communication bugs are more expensive than code bugs</h3>
      <p>The costliest mistake I've made on a client project wasn't a technical one. It was going quiet for a week while heads-down on a hard problem, and letting the client's anxiety fill that silence with worst-case assumptions. A short update that says "still working through it, here's specifically what's hard" costs five minutes and prevents a trust problem that can take weeks to repair. I now send a short status update at a fixed cadence on every project, even when there's genuinely nothing exciting to report.</p>

      <blockquote>Side projects teach you how to write code. Real projects teach you how to finish something that other people are depending on \u2014 a different, harder skill that most tutorials don't cover at all.</blockquote>

      <h3>Scope creep is a symptom, not the disease</h3>
      <p>I used to treat every added request as a discipline failure on the client's part. Usually it's actually a sign that the original scope didn't match the real problem closely enough. Now, when a request comes in mid-project, I ask what changed in their understanding, not just whether it's "in scope" \u2014 that question alone has prevented more than one relationship from turning adversarial over what was really a discovery process, not a broken promise.</p>
    `,
  },
];

/* small helper: reading time from word count, ~200 wpm */
function estimateReadingTime(html) {
  const text = html.replace(/<[^>]*>/g, ' ');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

ARTICLES.forEach((a) => {
  a.readingTime = estimateReadingTime(a.content);
  a.categoryName = (CATEGORIES.find((c) => c.slug === a.category) || {}).name || a.category;
});

/* sort newest first, once, at load */
ARTICLES.sort((a, b) => new Date(b.date) - new Date(a.date));

const BLOG_DATA = { AUTHOR, CATEGORIES, ARTICLES };
