"use client";

import { useState } from "react";

const Icon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z"/><path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    bolt: <path d="m13 2-3 9h7L9 22l3-9H5l8-11Z"/>,
    code: <><path d="m16 18 6-6-6-6M8 6l-6 6 6 6m6-14-4 16"/></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

const products = [
  { icon: "▤", name: "Doxera PDF", desc: "Professional PDF tools, made wonderfully simple.", color: "lavender", tag: "PRODUCTIVITY" },
  { icon: "✳", name: "Aveno AI", desc: "A private, thoughtful AI assistant for everyday work.", color: "mint", tag: "ARTIFICIAL INTELLIGENCE" },
  { icon: "◉", name: "Color Sort Puzzle", desc: "A little moment of calm for your busy mind.", color: "peach", tag: "GAMES" },
  { icon: "+", name: "Future Apps", desc: "The next useful idea is already taking shape.", color: "blue", tag: "IN THE WORKS" },
];
const services = ["Mobile app development", "Websites & web apps", "AI products & integrations", "Cloud software & SaaS", "Product design & UX", "APIs & consulting"];
const posts = [
  { category: "AI & PRODUCT", title: "Building AI that feels like a helpful teammate", date: "6 min read", icon: "✳", color: "mint" },
  { category: "ANDROID", title: "The small details that make a great mobile app", date: "4 min read", icon: "◈", color: "lavender" },
  { category: "SAAS", title: "A calmer approach to building software that scales", date: "8 min read", icon: "⌘", color: "peach" },
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className={dark ? "site dark" : "site"}>
      <header className="nav-wrap"><nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Aveno home"><span className="brand-mark">a</span> aveno<span className="brand-dot">.</span></a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {[ ["Products", "products"], ["Services", "services"], ["About", "about"], ["Careers", "careers"], ["Journal", "journal"] ].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </div>
        <div className="nav-actions"><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}><Icon name={dark ? "sun" : "moon"} size={18}/></button><a className="nav-cta" href="#contact">Let’s talk <Icon name="arrow" size={16}/></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Icon name="menu"/></button></div>
      </nav></header>

      <section className="hero container" id="home">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> INDEPENDENT SOFTWARE STUDIO <span className="eyebrow-line"/></div>
          <h1>Good ideas<br/>deserve <span className="gradient-text">great software.</span></h1>
          <p className="hero-lede">We build thoughtful apps, AI products, and software that make everyday life a little better.</p>
          <div className="hero-buttons"><a className="button primary" href="#contact">Let’s build something <Icon name="arrow" size={17}/></a><a className="button secondary" href="#products">Explore our work <span className="play">↘</span></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>D</span><span>✳</span></div><div><strong>Made with care in India</strong><small>For people everywhere <span>↗</span></small></div></div>
        </div>
        <div className="hero-art" aria-label="Illustration of connected Aveno software products" role="img">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-glow"/>
          <div className="floating-chip chip-top"><span className="chip-icon mint-icon">✳</span><span><b>Aveno AI</b><small>Thinking clearly</small></span><i className="status-dot"/></div>
          <div className="floating-chip chip-left"><span className="chip-icon purple-icon">▤</span><span><b>Doxera</b><small>PDF, simplified</small></span><span className="chip-arrow">↗</span></div>
          <div className="floating-chip chip-right"><span className="chip-icon blue-icon">⌁</span><span><b>All systems</b><small>Looking good</small></span><i className="status-dot"/></div>
          <div className="core-card"><div className="core-top"><span className="mini-mark">a.</span><span className="core-menu">•••</span></div><div className="core-spark"><Icon name="spark" size={36}/></div><div className="core-title">A little more<br/>possibility.</div><div className="core-caption">One thoughtful idea at a time.</div><div className="core-bars"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div><div className="core-footer"><span>AVENO STUDIO</span><span>01 — 04</span></div></div>
          <div className="art-caption"><span className="caption-line"/> A small studio for big possibilities</div>
        </div>
        <div className="hero-bottom"><span>INDEPENDENT BY DESIGN</span><div/><span>CURIOUS ABOUT WHAT’S NEXT</span><div/><span>BUILT TO BE USEFUL</span></div>
      </section>

      <section className="intro section" id="about"><div className="container intro-grid"><div><div className="section-label">01 — A LITTLE ABOUT US</div><h2>Small team.<br/><span className="muted-heading">Open horizons.</span></h2></div><div className="intro-text"><p>AVENO is an independent software company from India, building useful, beautiful, and reliable digital products for people everywhere.</p><p>We bring craft and curiosity to mobile apps, AI, and the cloud. The goal is simple: make technology feel a little more human.</p><a className="text-link" href="#contact">Get to know us <Icon name="arrow" size={16}/></a></div></div></section>

      <section className="products section" id="products"><div className="container"><div className="section-heading"><div><div className="section-label">02 — THINGS WE’RE MAKING</div><h2>Useful by nature.<br/><span className="muted-heading">A little unexpected.</span></h2></div><a className="text-link" href="#contact">Have an idea? <Icon name="arrow" size={16}/></a></div><div className="product-grid">{products.map((product, i) => <article className={`product-card ${product.color}`} key={product.name}><div className="product-meta"><span>{product.tag}</span><span className="card-index">0{i+1}</span></div><div className="product-icon">{product.icon}</div><h3>{product.name}</h3><p>{product.desc}</p><a href="#contact" aria-label={`Learn about ${product.name}`} className="round-arrow"><Icon name="arrow" size={18}/></a></article>)}</div></div></section>

      <section className="services section" id="services"><div className="container services-grid"><div className="services-intro"><div className="section-label">03 — HOW WE CAN HELP</div><h2>From first sketch<br/>to <span className="muted-heading">what’s next.</span></h2><p>One good partner for the whole journey. We join the dots between a promising idea and software people love to use.</p><a className="button dark-button" href="#contact">Tell us what you’re thinking <Icon name="arrow" size={17}/></a></div><div className="service-list">{services.map((service,i)=><div className="service-row" key={service}><span className="service-num">0{i+1}</span><span>{service}</span><span className="service-plus">↗</span></div>)}</div></div></section>

      <section className="values section"><div className="container"><div className="values-top"><div className="section-label">04 — THE AVENO WAY</div><h2>Thoughtful, all the way through.</h2></div><div className="values-grid"><article><span className="value-icon"><Icon name="spark"/></span><h3>Made with intention</h3><p>Every detail earns its place. We care about the feeling as much as the function.</p></article><article><span className="value-icon"><Icon name="shield"/></span><h3>Trust comes first</h3><p>Privacy, security, and reliability are part of the foundation from day one.</p></article><article><span className="value-icon"><Icon name="bolt"/></span><h3>Built to move</h3><p>Fast, focused software that keeps up with the people who depend on it.</p></article><article><span className="value-icon"><Icon name="globe"/></span><h3>Room to grow</h3><p>We build for today with the care and clarity to be ready for tomorrow.</p></article></div></div></section>

      <section className="numbers"><div className="container numbers-grid"><div className="number-intro"><div className="section-label">A GOOD START</div><p>Small beginnings.<br/>A lot still ahead.</p></div><div><strong>10<span>+</span></strong><small>Projects shipped</small></div><div><strong>100<span>K</span><span>+</span></strong><small>Downloads & counting</small></div><div><strong>99.9<span>%</span></strong><small>Uptime, by design</small></div></div></section>

      <section className="quote-section section"><div className="container quote-card"><div className="quote-mark">“</div><blockquote>AVENO made the complex feel simple. The team cared about the details, asked the right questions, and made something our customers genuinely love.</blockquote><div className="quote-author"><span className="author-avatar">R</span><span><b>Riya Mehta</b><small>Founder, early-stage startup</small></span><span className="quote-stars">★★★★★</span></div><div className="quote-dots"><span className="active"/><span/><span/></div></div></section>

      <section className="careers section" id="careers"><div className="container careers-card"><div className="careers-orb"><span>✳</span></div><div><div className="section-label">A NOTE TO THE CURIOUS</div><h2>Make good things<br/>with good people.</h2><p>We’re a small team with a long horizon. If you care about craft, kindness, and making useful things, we’d love to meet you.</p><a className="button primary" href="mailto:careers@aveno.in?subject=Working%20at%20AVENO">Say hello <Icon name="arrow" size={17}/></a></div><div className="careers-stamp">OPEN<br/>MINDS<br/><span>WELCOME</span></div></div></section>

      <section className="journal section" id="journal"><div className="container"><div className="section-heading"><div><div className="section-label">05 — NOTES FROM THE STUDIO</div><h2>Ideas worth<br/><span className="muted-heading">sharing.</span></h2></div><a className="text-link" href="mailto:hello@aveno.in?subject=AVENO%20Journal">More from the journal <Icon name="arrow" size={16}/></a></div><div className="journal-grid">{posts.map(post=><article className="journal-card" key={post.title}><div className={`journal-art ${post.color}`}><span>{post.icon}</span><i/><i/><i/></div><div className="journal-meta"><span>{post.category}</span><span>{post.date}</span></div><h3>{post.title}</h3><a href="mailto:hello@aveno.in?subject=AVENO%20Journal" aria-label={`Read ${post.title}`} className="journal-link">Read the story <span>↗</span></a></article>)}</div></div></section>

      <section className="contact section" id="contact"><div className="container contact-grid"><div><div className="section-label">06 — YOUR TURN</div><h2>Have a good<br/><span className="muted-heading">one in mind?</span></h2><p>Tell us what you’re dreaming up. A first idea, a tricky problem, or just a hello — we’re listening.</p><a className="contact-email" href="mailto:contact@aveno.in">contact@aveno.in <Icon name="arrow" size={17}/></a><div className="contact-place"><span className="pin">⌖</span><span><b>Kadapa, Andhra Pradesh</b><small>India · working everywhere</small></span></div></div><form className="contact-form" action="mailto:contact@aveno.in" method="get" encType="text/plain"><div className="form-heading"><span>LET’S START A CONVERSATION</span><span className="form-spark">✳</span></div><label>Your name<input name="name" placeholder="What should we call you?" required/></label><label>Email address<input type="email" name="email" placeholder="you@example.com" required/></label><label>What’s on your mind?<textarea name="message" rows={3} placeholder="A little about your project..." required/></label><button className="button primary form-submit" type="submit">Send us a note <Icon name="arrow" size={17}/></button><small className="form-note">We’ll get back to you as soon as we can.</small></form></div></section>

      <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand-col"><a className="brand" href="#home"><span className="brand-mark">a</span> aveno<span className="brand-dot">.</span></a><p>A small software studio<br/>for big possibilities.</p><span className="footer-location"><span className="pulse"/> MADE WITH CARE IN INDIA</span></div><div className="footer-links"><div><span>EXPLORE</span><a href="#products">Our products</a><a href="#services">What we do</a><a href="#about">Our story</a><a href="#careers">Careers</a></div><div><span>SAY HELLO</span><a href="mailto:contact@aveno.in">Email us</a><a href="#journal">The journal</a><a href="https://aveno.in">aveno.in ↗</a></div><div><span>ELSEWHERE</span><a href="https://linkedin.com" aria-label="LinkedIn">LinkedIn ↗</a><a href="https://github.com" aria-label="GitHub">GitHub ↗</a><a href="https://x.com" aria-label="X">X ↗</a></div></div></div><div className="footer-bottom"><span>© 2026 AVENO SOFTWARE. ALL GOOD THINGS TAKE TIME.</span><span>BUILD. PUBLISH. GROW. <i>✳</i></span><a href="mailto:contact@aveno.in?subject=Privacy%20Policy">Privacy & terms</a></div></div></footer>
    </main>
  );
}
