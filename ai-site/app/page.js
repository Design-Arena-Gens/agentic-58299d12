import styles from "./page.module.css";

const features = [
  {
    title: "Autonomous Agents",
    description:
      "Design AI agents that plan, reason, and execute complex workflows across your business stack.",
    impact: "Save 18 hours per analyst every week with self-directed automations.",
  },
  {
    title: "Generative Interfaces",
    description:
      "Blend natural language, voice, and visual inputs into one adaptive canvas powered by multi-modal models.",
    impact:
      "Deliver frictionless user journeys that adapt in real time to intent, sentiment, and context.",
  },
  {
    title: "Responsible AI Guardrails",
    description:
      "Deploy policy-driven moderation, lineage tracking, and bias mitigation throughout the lifecycle.",
    impact: "Meet enterprise compliance standards without slowing down experimentation.",
  },
];

const timeline = [
  {
    phase: "Explore",
    title: "Opportunity Framing Workshop",
    detail:
      "Pinpoint the high-leverage moments in your customer or employee journey where intelligence creates outsized value.",
  },
  {
    phase: "Design",
    title: "Experience Blueprinting",
    detail:
      "Prototype conversation flows, orchestrations, and interface states with rapid model-in-the-loop testing.",
  },
  {
    phase: "Build",
    title: "Production Deployment",
    detail:
      "Integrate with your existing stack, establish evaluation pipelines, and swap in best-fit foundation models.",
  },
  {
    phase: "Scale",
    title: "Learning Systems",
    detail:
      "Instrument continuous feedback, retrain agents with real data, and surface measurable business outcomes.",
  },
];

const solutions = [
  {
    sector: "Customer Experience",
    headline: "Conversational copilots that resolve 73% of requests autonomously.",
    bullets: [
      "Real-time knowledge grounding from your docs, CRM, and incident history.",
      "Escalation-aware UX that hands off full context to human teammates.",
      "Embedded analytics to spot emerging intent shifts instantly.",
    ],
  },
  {
    sector: "Operations",
    headline: "Digital teammates that orchestrate complex back-office workflows.",
    bullets: [
      "Automate financial reconciliations, compliance checks, and approvals.",
      "Break down multi-day cases into adaptive AI-first playbooks.",
      "Guarantee auditability with time-stamped reasoning trails.",
    ],
  },
  {
    sector: "Product",
    headline: "Adaptive in-product assistants that personalize every interaction.",
    bullets: [
      "Multi-modal interfaces that learn preferred formats per user.",
      "Experiment-friendly architecture for rapid model benchmarking.",
      "Evaluation suites to measure satisfaction, completion, and trust.",
    ],
  },
];

const faqs = [
  {
    question: "Which models do you support?",
    answer:
      "We are model-agnostic. Connect OpenAI, Anthropic, Google, Llama, or custom fine-tuned models and switch instantly with traffic splitting.",
  },
  {
    question: "How do you evaluate quality?",
    answer:
      "Scenario-based test harnesses, human-in-the-loop reviews, Monte Carlo hallucination sweeps, and production telemetry ensure the system stays aligned.",
  },
  {
    question: "What about data privacy?",
    answer:
      "Data never leaves your secure boundary. We provide SOC 2 Type II controls, regional hosting, and encrypted retrieval pipelines.",
  },
  {
    question: "How quickly can we launch?",
    answer:
      "Most teams ship their first production use case in 6 weeks with our AI transformation playbook and embedded specialists.",
  },
];

const resources = [
  {
    title: "Designing Multi-Agent Systems",
    description:
      "A strategic primer on orchestrating collaborative agents across customer, ops, and engineering workflows.",
    link: "#",
  },
  {
    title: "The Evaluation Field Guide",
    description:
      "How to combine human feedback, synthetic testing, and guardrail metrics to ship reliable AI experiences.",
    link: "#",
  },
  {
    title: "Blueprint: AI-Ready Data Foundations",
    description:
      "A practical checklist for setting up retrieval pipelines, embeddings, and governance that scale.",
    link: "#",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.badgeGlow} />
          <span className={styles.brandName}>NeonIntellect</span>
        </div>
        <nav className={styles.nav}>
          <a href="#solutions">Solutions</a>
          <a href="#process">Process</a>
          <a href="#resources">Resources</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className={styles.requestDemo} href="#cta">
          Request a demo
        </a>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.tagline}>Applied Intelligence Platform</span>
            <h1>
              Build human-centered AI that thinks, acts, and learns with your
              teams.
            </h1>
            <p>
              NeonIntellect blends intelligent agents, adaptive interfaces, and
              enterprise guardrails into one launch-ready platform. Design
              experiences that stay aligned with your brand, your policies, and
              your customers—at every touchpoint.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryCta} href="#cta">
                Launch your pilot
              </a>
              <a className={styles.secondaryCta} href="#resources">
                Explore playbooks
              </a>
            </div>
          </div>
          <div className={styles.dashboardCard}>
            <div className={styles.cardHeader}>
              <span>Live Intelligence Map</span>
              <span className={styles.cardPulse} />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Reasoning depth</span>
                <span className={styles.metricValue}>12.4 steps</span>
                <span className={styles.metricDelta}>+38%</span>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Trust score</span>
                <span className={styles.metricValue}>97/100</span>
                <span className={styles.metricDelta}>stable</span>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Autonomous resolutions</span>
                <span className={styles.metricValue}>73%</span>
                <span className={styles.metricDelta}>+19 pts</span>
              </div>
              <ul className={styles.signalList}>
                <li>
                  <span className={styles.signalBadge}>CX</span> Escalation load
                  down 41% after agent rollout.
                </li>
                <li>
                  <span className={styles.signalBadge}>OPS</span> Audit trail
                  generated for 1,024 workflows.
                </li>
                <li>
                  <span className={styles.signalBadge}>PRODUCT</span> Multi-modal
                  UI experiment winning with +27 NPS.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.stats}>
          <div>
            <span className={styles.statValue}>4.2×</span>
            <p>Faster iteration cycles with model-in-the-loop design.</p>
          </div>
          <div>
            <span className={styles.statValue}>180M+</span>
            <p>Customer interactions powered by NeonIntellect every month.</p>
          </div>
          <div>
            <span className={styles.statValue}>99.9%</span>
            <p>Policy adherence backed by responsible AI guardrails.</p>
          </div>
          <div>
            <span className={styles.statValue}>6 weeks</span>
            <p>Average time-to-production for your first AI-powered moment.</p>
          </div>
        </section>

        <section id="solutions" className={styles.features}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>Solutions</span>
            <h2>Intelligence woven into every layer of your organization.</h2>
            <p>
              Purpose-built blueprints accelerate the path from prototype to
              measurable business impact. Mix and match components to suit your
              roadmap.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article key={feature.title} className={styles.featureCard}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className={styles.featureImpact}>{feature.impact}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className={styles.timeline}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>Process</span>
            <h2>A transformation playbook that compounds.</h2>
            <p>
              We embed alongside your team, align on outcomes, and deliver
              production-ready intelligence systems without the guesswork.
            </p>
          </div>
          <div className={styles.timelineGrid}>
            {timeline.map((step) => (
              <div key={step.phase} className={styles.timelineCard}>
                <span className={styles.timelinePhase}>{step.phase}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.solutions}>
          {solutions.map((solution) => (
            <article key={solution.sector} className={styles.solutionCard}>
              <div className={styles.solutionHeader}>
                <span className={styles.solutionBadge}>{solution.sector}</span>
                <h3>{solution.headline}</h3>
              </div>
              <ul className={styles.solutionList}>
                {solution.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="resources" className={styles.resources}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>Resources</span>
            <h2>Stay ahead with the latest applied AI research.</h2>
            <p>
              Browse our living library of insights, frameworks, and field notes
              from real deployments across industries.
            </p>
          </div>
          <div className={styles.resourceGrid}>
            {resources.map((resource) => (
              <a key={resource.title} href={resource.link} className={styles.resourceCard}>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <span className={styles.resourceLink}>Read the report →</span>
              </a>
            ))}
          </div>
        </section>

        <section id="faq" className={styles.faq}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionTag}>FAQ</span>
            <h2>Answers for forward-thinking teams.</h2>
            <p>
              From architecture to compliance, we co-create the path to reliable
              intelligence with clarity and confidence.
            </p>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <article key={faq.question} className={styles.faqCard}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="cta" className={styles.cta}>
          <div>
            <span className={styles.sectionTag}>Get started</span>
            <h2>Bring AI to market with confidence.</h2>
            <p>
              Share your vision and we&apos;ll assemble a dedicated pod of AI
              strategists, designers, and machine learning engineers in days—
              not months.
            </p>
          </div>
          <form className={styles.ctaForm}>
            <label>
              <span>Work email</span>
              <input type="email" name="email" placeholder="you@company.com" />
            </label>
            <label>
              <span>Focus area</span>
              <select name="focus">
                <option value="cx">Customer experience</option>
                <option value="ops">Operations</option>
                <option value="product">Product & Growth</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label className={styles.fullWidth}>
              <span>How can we help?</span>
              <textarea
                name="message"
                placeholder="Share your goals, timelines, and success metrics."
              />
            </label>
            <button type="submit">Book strategy session</button>
          </form>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.brand}>
          <span className={styles.badgeGlow} />
          <span className={styles.brandName}>NeonIntellect</span>
        </div>
        <p>
          Future-proofing organizations with responsible, human-centered AI.
        </p>
        <div className={styles.footerLinks}>
          <a href="#solutions">Solutions</a>
          <a href="#process">Process</a>
          <a href="#resources">Resources</a>
          <a href="#faq">FAQ</a>
          <a href="#cta">Contact</a>
        </div>
      </footer>
    </div>
  );
}
