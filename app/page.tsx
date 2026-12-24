const services = [
  ["↗", "Performance Marketing", "Spend smart. Grow with campaigns built around outcomes."],
  ["⌕", "SEO & Organic Growth", "Get discovered by the people already looking for you."],
  ["◎", "Social Media", "Build a brand people recognise, remember and follow."],
  ["⌘", "Website Development", "Fast, thoughtful websites that turn visits into enquiries."],
  ["✳", "Branding & Creatives", "A distinct identity with scroll-stopping creative."],
  ["✦", "AI Marketing", "Put practical AI to work across your marketing."],
  ["◉", "WhatsApp Marketing", "Start conversations and build stronger relationships."],
  ["✉", "Email Marketing", "Turn attention into lasting customer relationships."]
];

const projects = [
  { name: "Rehnoor Jewels", type: "E-commerce · Performance creative", style: "jewels", tag: "Brand storytelling" },
  { name: "Shiv Shakti", type: "Hospitality · Local growth", style: "hospitality", tag: "Local visibility" },
  { name: "Velaro", type: "Manufacturing · Digital presence", style: "bags", tag: "Brand presence" }
];

const steps = [
  ["01", "Let’s talk", "First, we understand your goals, audience and business."],
  ["02", "Make a plan", "A clear strategy, the right channels and a practical roadmap."],
  ["03", "Make it happen", "Our team creates, launches, tests and improves."],
  ["04", "Grow together", "We track what matters and keep finding room to grow."]
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Paaji and Pixels home"><span className="brand-mark">✣</span><span>Paaji <i>&</i> Pixels<span className="reg">®</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="active" href="#home">Home</a><a href="#services">Services <span>⌄</span></a><a href="#industries">Industries <span>⌄</span></a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">Let’s Talk <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span>✦</span> OYE! MEET YOUR DIGITAL PAAJI <span>✦</span></div>
          <h1>We turn brands<br/>into <em>growth</em><br/><strong>stories.</strong></h1>
          <p className="hero-lede">A creative digital growth studio blending strategy, creativity and performance to help ambitious businesses grow online.</p>
          <div className="hero-actions"><a className="button button-primary" href="#contact">Let’s grow your brand <span>↗</span></a><a className="button button-outline" href="#about"><span className="play">▶</span> Meet your Paaji</a></div>
          <div className="pill-row"><span>✳ Strategy</span><span>✦ Creativity</span><span>▥ Performance</span><span>↗ Growth</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract purple and coral creative shapes">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="sunburst">✳</div>
          <div className="paaji-card"><div className="avatar"><div className="turban"></div><div className="face"><span className="eyes">• &nbsp; •</span><span className="moustache">⌣</span><span className="smile"></span></div><div className="beard"></div><div className="jacket"></div></div><span className="avatar-note">Your Digital<br/><b>Paaji!</b> <span>↙</span></span></div>
          <div className="float-card growth"><span className="float-label">THE GROWTH MINDSET</span><b>Big ideas.<br/>Better outcomes.</b><div className="mini-bars"><i></i><i></i><i></i><i></i><i></i></div></div>
          <div className="float-card campaigns"><span className="rocket">↗</span><div><b>Made to move</b><small>Strategy meets creativity</small></div></div>
          <span className="pixel pixel-a">▪▪<br/>▪</span><span className="pixel pixel-b">▪<br/>▪▪</span>
        </div>
      </section>

      <section className="trust-strip"><span className="trust-intro">GOOD PEOPLE.<br/><b>GOOD WORK.</b></span><span className="trust-name serif">Rehnoor <small>JEWELS</small></span><span className="trust-name">SHIV SHAKTI <small>BANQUETS & RESTAURANTS</small></span><span className="trust-name italic">Stellar <small>GYMKHANA</small></span><span className="trust-name bold">Velaro</span><span className="trust-name">Ethical <small>INFRASTRUCTURES</small></span></section>

      <section className="services section-wrap" id="services">
        <div className="section-intro"><span className="section-kicker">WHAT WE BRING TO THE TABLE</span><h2>Good ideas.<br/><em>Great growth.</em></h2><p>From the first click to the next big milestone, we bring the right mix of creative and performance.</p><a className="text-link" href="#contact">Explore how we can help <span>↗</span></a></div>
        <div className="service-grid">{services.map(([icon, title, desc], i) => <article className={`service-card ${i % 3 === 0 ? "featured" : ""}`} key={title}><span className="service-icon">{icon}</span><h3>{title} <span>↗</span></h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="about-band" id="about"><div className="about-visual"><div className="about-circle"><span className="big-quote">“</span><span className="hand-note">Thoda desi.<br/>Full-on digital.</span><span className="spark">✳</span></div><div className="sticker">THE PAAJI<br/>PROMISE <b>✦</b></div></div><div className="about-copy"><span className="section-kicker">NOT JUST ANOTHER AGENCY</span><h2>Meet your<br/><em>Digital Paaji.</em></h2><p>Think of us as the growth partner who brings straight talk, sharp ideas and sleeves-rolled-up energy to your business. No confusing jargon. No one-size-fits-all plans. Just thoughtful work that moves your brand forward.</p><a className="button button-light" href="#contact">Get to know us <span>↗</span></a></div></section>

      <section className="work section-wrap" id="work"><div className="section-heading"><div><span className="section-kicker">A LITTLE PROOF OF OUR PIXELS</span><h2>Work that <em>speaks.</em></h2></div><p>Different businesses. Different challenges.<br/>One goal: meaningful digital progress.</p></div><div className="project-grid">{projects.map((p) => <article className="project-card" key={p.name}><div className={`project-image ${p.style}`}><span className="project-tag">{p.tag}</span><span className="project-art-word">{p.style === "jewels" ? "DETAILS" : p.style === "hospitality" ? "EXPERIENCE" : "CARRY MORE"}</span></div><div className="project-meta"><div><h3>{p.name}</h3><p>{p.type}</p></div><span className="project-arrow">↗</span></div></article>)}</div></section>

      <section className="process section-wrap" id="industries"><div className="process-heading"><span className="section-kicker">NO MAGIC TRICKS. JUST A GOOD PROCESS.</span><h2>Simple steps.<br/><em>Solid momentum.</em></h2></div><div className="steps">{steps.map(([num, title, desc]) => <article className="step" key={num}><span className="step-num">{num}</span><span className="step-icon">{["☏","◎","✳","↗"][Number(num)-1]}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>

      <section className="quote-section"><div className="quote-mark">“</div><div><p>Good marketing should feel like a conversation, not a sales pitch. We bring the right people, ideas and channels together to make your next move count.</p><span>THE PAAJI & PIXELS WAY</span></div><div className="quote-doodle">Brands that<br/><b>move forward.</b> ↗</div></section>

      <section className="contact-cta" id="contact"><div><span className="section-kicker">CHALO, LET’S MAKE SOMETHING HAPPEN</span><h2>Oye! Ready to<br/><em>grow your brand?</em></h2></div><p>Bring your big idea, your business challenge or just a little curiosity. We’ll bring the chai-level conversation and a plan to move forward.</p><a className="button button-coral" href="mailto:hello@paajiandpixels.com">Let’s talk business <span>↗</span></a><span className="cta-spark">✳</span></section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark">✣</span><span>Paaji <i>&</i> Pixels<span className="reg">®</span></span></a><p>Desi roots. Digital moves.</p><div className="footer-links"><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div><small>© {new Date().getFullYear()} Paaji & Pixels. Made with a little extra Paaji energy.</small></footer>
    </main>
  );
}