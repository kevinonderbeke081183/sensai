// SensAI Landing Page - Demand Orchestration for Modern CPG Brands
// Location: src/LandingPage.jsx

import React, { useState, useEffect, useRef } from 'react';

export default function LandingPage({ onEnterApp }) {
  const [activeTab, setActiveTab] = useState('problem-tab');
  const revealRefs = useRef([]);

  // Load Google Fonts
  useEffect(() => {
    if (!document.querySelector('link[href*="Bricolage+Grotesque"]')) {
      const preconnect1 = document.createElement('link');
      preconnect1.rel = 'preconnect';
      preconnect1.href = 'https://fonts.googleapis.com';
      document.head.appendChild(preconnect1);

      const preconnect2 = document.createElement('link');
      preconnect2.rel = 'preconnect';
      preconnect2.href = 'https://fonts.gstatic.com';
      preconnect2.crossOrigin = 'true';
      document.head.appendChild(preconnect2);

      const fontLink = document.createElement('link');
      fontLink.rel = 'stylesheet';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
      document.head.appendChild(fontLink);
    }
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('sensai-visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    const els = document.querySelectorAll('.sensai-reveal');
    els.forEach(el => observer.observe(el));
    return () => els.forEach(el => observer.unobserve(el));
  }, []);

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const company = form.querySelector('input[type="text"]').value;
    alert(`Thanks! We'll reach out to ${email}${company ? ` at ${company}` : ''} soon.`);
    form.reset();
  };

  return (
    <>
      <style>{`
        .sensai-landing *, .sensai-landing *::before, .sensai-landing *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --bg-primary: #08090a;
          --bg-surface: #111214;
          --bg-elevated: #191b1f;
          --border-subtle: rgba(255,255,255,0.06);
          --border-medium: rgba(255,255,255,0.10);
          --text-primary: #ededef;
          --text-secondary: #8a8f98;
          --text-tertiary: #5c5f66;
          --accent: #00c896;
          --accent-dim: rgba(0,200,150,0.12);
          --accent-glow: rgba(0,200,150,0.25);
          --red: #f04438;
          --red-dim: rgba(240,68,56,0.12);
          --amber: #f79009;
          --amber-dim: rgba(247,144,9,0.12);
          --font-display: 'Bricolage Grotesque', serif;
          --font-body: 'Plus Jakarta Sans', sans-serif;
          --radius: 12px;
          --radius-sm: 8px;
          --radius-lg: 16px;
        }

        .sensai-landing {
          font-family: var(--font-body);
          background: var(--bg-primary);
          color: var(--text-primary);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
          min-height: 100vh;
        }

        .sensai-landing a { color: inherit; }

        /* NAV */
        .sensai-nav {
          position: fixed;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100;
          display: flex;
          align-items: center;
          gap: 2px;
          padding: 8px 8px 8px 20px;
          background: rgba(17,18,20,0.75);
          backdrop-filter: blur(24px) saturate(1.4);
          -webkit-backdrop-filter: blur(24px) saturate(1.4);
          border: 1px solid var(--border-subtle);
          border-radius: 100px;
          font-size: 14px;
          font-weight: 500;
        }

        .sensai-nav-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-right: 20px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 16px;
          color: var(--text-primary);
          text-decoration: none;
          letter-spacing: -0.02em;
          cursor: pointer;
        }

        .sensai-nav-logo svg { flex-shrink: 0; }

        .sensai-nav-links { display: flex; align-items: center; gap: 2px; }

        .sensai-nav-links a,
        .sensai-nav-links button {
          color: var(--text-secondary);
          text-decoration: none;
          padding: 6px 14px;
          border-radius: 100px;
          transition: color 0.2s, background 0.2s;
          border: none;
          background: none;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
        }

        .sensai-nav-links a:hover,
        .sensai-nav-links button:hover { color: var(--text-primary); background: rgba(255,255,255,0.06); }

        .sensai-nav-cta {
          margin-left: 12px;
          padding: 8px 18px !important;
          background: var(--text-primary) !important;
          color: var(--bg-primary) !important;
          border-radius: 100px;
          font-weight: 600 !important;
          transition: opacity 0.2s !important;
        }

        .sensai-nav-cta:hover { opacity: 0.85; background: var(--text-primary) !important; }

        /* HERO */
        .sensai-hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 140px 64px 80px;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
        }

        .sensai-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px 6px 10px;
          border-radius: 100px;
          background: var(--accent-dim);
          color: var(--accent);
          font-size: 13px;
          font-weight: 600;
          width: fit-content;
          margin-bottom: 32px;
          letter-spacing: 0.01em;
        }

        .sensai-hero-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          animation: sensai-pulse-dot 2s ease-in-out infinite;
        }

        @keyframes sensai-pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .sensai-hero h1 {
          font-family: var(--font-display);
          font-size: clamp(48px, 6vw, 76px);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.035em;
          max-width: 800px;
          margin-bottom: 28px;
        }

        .sensai-hero h1 .sensai-accent { color: var(--accent); }

        .sensai-hero-sub {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 520px;
          line-height: 1.7;
          margin-bottom: 44px;
          font-weight: 400;
        }

        .sensai-hero-actions { display: flex; gap: 12px; align-items: center; margin-bottom: 72px; }

        .sensai-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          background: var(--text-primary);
          color: var(--bg-primary);
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 600;
          border: none;
          border-radius: 100px;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          text-decoration: none;
        }

        .sensai-btn-primary:hover { opacity: 0.85; transform: translateY(-1px); }

        .sensai-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          background: transparent;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 500;
          border: 1px solid var(--border-medium);
          border-radius: 100px;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s, transform 0.15s;
          text-decoration: none;
        }

        .sensai-btn-secondary:hover { color: var(--text-primary); border-color: rgba(255,255,255,0.2); transform: translateY(-1px); }

        .sensai-hero-stats { display: flex; gap: 56px; }

        .sensai-stat { display: flex; flex-direction: column; gap: 4px; }

        .sensai-stat-value {
          font-family: var(--font-display);
          font-size: 32px;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--text-primary);
        }

        .sensai-stat-label {
          font-size: 13px;
          color: var(--text-tertiary);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .sensai-hero-glow {
          position: absolute;
          top: 10%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
          filter: blur(120px);
          opacity: 0.35;
          pointer-events: none;
        }

        /* SECTIONS */
        .sensai-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 120px 64px;
        }

        .sensai-section-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 24px;
        }

        .sensai-label-red { background: var(--red-dim); color: var(--red); }
        .sensai-label-green { background: var(--accent-dim); color: var(--accent); }
        .sensai-label-amber { background: var(--amber-dim); color: var(--amber); }

        .sensai-section-title {
          font-family: var(--font-display);
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 16px;
        }

        .sensai-section-sub {
          font-size: 17px;
          color: var(--text-secondary);
          max-width: 560px;
          line-height: 1.7;
          margin-bottom: 56px;
        }

        /* PROBLEM CARDS */
        .sensai-problem-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .sensai-problem-card {
          background: var(--bg-surface);
          padding: 40px 32px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: background 0.3s;
        }

        .sensai-problem-card:hover { background: var(--bg-elevated); }

        .sensai-problem-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .sensai-icon-red { background: var(--red-dim); color: var(--red); }
        .sensai-icon-amber { background: var(--amber-dim); color: var(--amber); }

        .sensai-problem-card h3 {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }

        .sensai-problem-card p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.65;
        }

        .sensai-problem-stat {
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid var(--border-subtle);
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 14px;
          letter-spacing: -0.01em;
        }

        .sensai-problem-stat .sensai-val { color: var(--red); font-size: 20px; }
        .sensai-problem-stat .sensai-desc { color: var(--text-tertiary); font-weight: 400; font-size: 13px; margin-left: 4px; }

        /* SOLUTION TABS */
        .sensai-approach-grid {
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 0;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--border-subtle);
        }

        .sensai-approach-tabs {
          background: var(--bg-surface);
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          border-right: 1px solid var(--border-subtle);
        }

        .sensai-approach-tab {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: background 0.2s;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          border: none;
          background: none;
          text-align: left;
          font-family: var(--font-body);
          width: 100%;
        }

        .sensai-approach-tab:hover { background: rgba(255,255,255,0.04); }

        .sensai-approach-tab.sensai-tab-active {
          background: var(--bg-elevated);
          color: var(--text-primary);
        }

        .sensai-tab-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          flex-shrink: 0;
        }

        .sensai-tab-desc {
          font-size: 12px;
          color: var(--text-tertiary);
          font-weight: 400;
          margin-top: 2px;
        }

        .sensai-approach-content {
          padding: 48px;
          background: var(--bg-primary);
          display: none;
        }

        .sensai-approach-content.sensai-content-active { display: block; }

        .sensai-approach-content h3 {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sensai-approach-content p {
          font-size: 16px;
          color: var(--text-secondary);
          line-height: 1.7;
          max-width: 520px;
          margin-bottom: 28px;
        }

        .sensai-callout-box {
          padding: 20px 24px;
          border-radius: var(--radius);
          border: 1px solid var(--border-subtle);
          background: var(--bg-surface);
        }

        .sensai-callout-label {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 8px;
        }

        .sensai-callout-value {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }

        /* LOOP SYSTEM */
        .sensai-loop-section { text-align: center; }
        .sensai-loop-section .sensai-section-sub { margin-left: auto; margin-right: auto; }

        .sensai-loop-steps {
          display: flex;
          justify-content: center;
          gap: 1px;
          background: var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin-top: 56px;
        }

        .sensai-loop-step {
          flex: 1;
          background: var(--bg-surface);
          padding: 40px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          transition: background 0.3s;
          position: relative;
        }

        .sensai-loop-step:hover { background: var(--bg-elevated); }

        .sensai-loop-step-icon {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          background: var(--accent-dim);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 4px;
        }

        .sensai-loop-step-icon svg { color: var(--accent); }

        .sensai-loop-step h4 {
          font-family: var(--font-display);
          font-size: 15px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .sensai-loop-step p {
          font-size: 13px;
          color: var(--text-tertiary);
          line-height: 1.5;
        }

        .sensai-loop-step-number {
          position: absolute;
          top: 16px;
          right: 16px;
          font-family: var(--font-display);
          font-size: 12px;
          font-weight: 600;
          color: var(--text-tertiary);
        }

        /* BUILT FOR */
        .sensai-brands-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .sensai-brand-card {
          background: var(--bg-surface);
          padding: 48px 32px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          transition: background 0.3s;
        }

        .sensai-brand-card:hover { background: var(--bg-elevated); }

        .sensai-brand-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: var(--accent-dim);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sensai-brand-card h3 {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }

        .sensai-brand-card p { font-size: 14px; color: var(--text-secondary); line-height: 1.5; }

        /* TESTIMONIAL */
        .sensai-testimonial-wrapper {
          max-width: 640px;
          margin: 0 auto;
          text-align: center;
          padding: 80px 0;
        }

        .sensai-testimonial-stars { color: var(--amber); font-size: 20px; letter-spacing: 4px; margin-bottom: 28px; }

        .sensai-testimonial-quote {
          font-family: var(--font-display);
          font-size: clamp(20px, 2.5vw, 26px);
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: -0.02em;
          margin-bottom: 28px;
          color: var(--text-primary);
        }

        .sensai-testimonial-author {
          font-size: 14px;
          color: var(--text-tertiary);
        }

        /* CTA / WAITLIST */
        .sensai-cta-section { text-align: center; padding-bottom: 120px; }

        .sensai-cta-icon {
          width: 64px;
          height: 64px;
          border-radius: 18px;
          background: var(--accent-dim);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 28px;
        }

        .sensai-cta-section h2 {
          font-family: var(--font-display);
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 700;
          letter-spacing: -0.03em;
          margin-bottom: 12px;
        }

        .sensai-cta-section .sensai-section-sub {
          margin-left: auto;
          margin-right: auto;
          margin-bottom: 40px;
        }

        .sensai-cta-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 400px;
          margin: 0 auto;
        }

        .sensai-cta-form input {
          width: 100%;
          padding: 14px 20px;
          border-radius: var(--radius);
          border: 1px solid var(--border-medium);
          background: var(--bg-surface);
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s;
        }

        .sensai-cta-form input::placeholder { color: var(--text-tertiary); }
        .sensai-cta-form input:focus { border-color: var(--accent); }

        .sensai-cta-form button {
          width: 100%;
          padding: 15px 28px;
          border-radius: var(--radius);
          border: none;
          background: var(--accent);
          color: var(--bg-primary);
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }

        .sensai-cta-form button:hover { opacity: 0.9; transform: translateY(-1px); }

        .sensai-cta-note {
          font-size: 13px;
          color: var(--text-tertiary);
          margin-top: 12px;
        }

        /* FOOTER */
        .sensai-footer {
          border-top: 1px solid var(--border-subtle);
          padding: 40px 64px;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sensai-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 15px;
          color: var(--text-secondary);
        }

        .sensai-footer-right {
          font-size: 13px;
          color: var(--text-tertiary);
        }

        /* DIVIDER */
        .sensai-divider {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 64px;
        }

        .sensai-divider hr {
          border: none;
          border-top: 1px solid var(--border-subtle);
        }

        /* ANIMATIONS */
        .sensai-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }

        .sensai-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .sensai-reveal-delay-1 { transition-delay: 0.1s; }
        .sensai-reveal-delay-2 { transition-delay: 0.2s; }
        .sensai-reveal-delay-3 { transition-delay: 0.3s; }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .sensai-nav { top: 8px; padding: 6px 6px 6px 14px; font-size: 13px; }
          .sensai-nav-links a, .sensai-nav-links button { padding: 6px 10px; }
          .sensai-hero { padding: 120px 28px 64px; }
          .sensai-section { padding: 80px 28px; }
          .sensai-problem-grid, .sensai-brands-grid { grid-template-columns: 1fr; }
          .sensai-approach-grid { grid-template-columns: 1fr; }
          .sensai-approach-tabs { flex-direction: row; overflow-x: auto; border-right: none; border-bottom: 1px solid var(--border-subtle); }
          .sensai-approach-content { padding: 32px 24px; }
          .sensai-loop-steps { flex-direction: column; }
          .sensai-hero-stats { gap: 32px; flex-wrap: wrap; }
          .sensai-footer { flex-direction: column; gap: 16px; text-align: center; padding: 32px 28px; }
        }

        @media (max-width: 640px) {
          .sensai-nav-links { display: none; }
          .sensai-nav { padding: 8px 8px 8px 16px; }
          .sensai-hero h1 { font-size: 36px; }
          .sensai-hero-actions { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="sensai-landing">

        {/* NAV */}
        <nav className="sensai-nav">
          <a href="#" className="sensai-nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="6" fill="#00c896"/>
              <path d="M7 12.5L10.5 16L17 8.5" stroke="#08090a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            SensAI
          </a>
          <div className="sensai-nav-links">
            <a href="#problem">Problem</a>
            <a href="#solution">Solution</a>
            <a href="#system">How It Works</a>
            <button onClick={() => onEnterApp('signals')}>Trends Demo</button>
            <button onClick={() => onEnterApp('inventory')}>Inventory Demo</button>
            <button className="sensai-nav-cta" onClick={() => { document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth' }); }}>Join Waitlist</button>
          </div>
        </nav>

        {/* HERO */}
        <div className="sensai-hero">
          <div className="sensai-hero-glow"></div>
          <div className="sensai-hero-badge sensai-reveal">
            <span className="sensai-hero-badge-dot"></span>
            Introducing Demand Orchestration
          </div>
          <h1 className="sensai-reveal sensai-reveal-delay-1">
            Turn inventory into<br/><span className="sensai-accent">profitable sales</span>
          </h1>
          <p className="sensai-hero-sub sensai-reveal sensai-reveal-delay-2">
            The service that connects supply chain data with influencer marketing to guide demand in real-time. No more write-offs. No more brand-damaging discounts.
          </p>
          <div className="sensai-hero-actions sensai-reveal sensai-reveal-delay-3">
            <button className="sensai-btn-primary" onClick={() => { document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth' }); }}>
              Join the Waitlist
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="sensai-btn-secondary" onClick={() => onEnterApp('signals')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polygon points="6,3 13,8 6,13" fill="currentColor"/></svg>
              Trends Demo
            </button>
            <button className="sensai-btn-secondary" onClick={() => onEnterApp('inventory')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="4" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill="none"/><path d="M5 7h6M5 9.5h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
              Inventory Demo
            </button>
          </div>
          <div className="sensai-hero-stats sensai-reveal sensai-reveal-delay-3">
            <div className="sensai-stat">
              <span className="sensai-stat-value">3x</span>
              <span className="sensai-stat-label">Average ROI</span>
            </div>
            <div className="sensai-stat">
              <span className="sensai-stat-value">&euro;7,640</span>
              <span className="sensai-stat-label">Saved per Campaign</span>
            </div>
            <div className="sensai-stat">
              <span className="sensai-stat-value">18 days</span>
              <span className="sensai-stat-label">Early Detection</span>
            </div>
          </div>
        </div>

        <div className="sensai-divider"><hr/></div>

        {/* PROBLEM */}
        <section id="problem" className="sensai-section">
          <span className="sensai-section-label sensai-label-red sensai-reveal">The Industry Problem</span>
          <h2 className="sensai-section-title sensai-reveal">
            CPG companies lose millions to<br/>inventory write-offs
          </h2>
          <p className="sensai-section-sub sensai-reveal">
            Short shelf life products expire. The &ldquo;solution&rdquo;? Deep discounts that destroy margins and brand value.
          </p>

          <div className="sensai-problem-grid sensai-reveal">
            <div className="sensai-problem-card">
              <div className="sensai-problem-icon sensai-icon-red">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2L3 18H17L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M10 8V11M10 14V14.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <h3>Expiring Inventory</h3>
              <p>Products with 28-60 day shelf life need faster velocity than forecasts predicted.</p>
              <div className="sensai-problem-stat">
                <span className="sensai-val">&euro;25,600</span>
                <span className="sensai-desc">at risk per SKU</span>
              </div>
            </div>
            <div className="sensai-problem-card">
              <div className="sensai-problem-icon sensai-icon-amber">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3V17M6 7L10 3L14 7M4 13H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h3>Margin Destruction</h3>
              <p>Panic discounts to retailers at 50% off destroy your margins and set bad precedents.</p>
              <div className="sensai-problem-stat">
                <span className="sensai-val">50%</span>
                <span className="sensai-desc">margin lost</span>
              </div>
            </div>
            <div className="sensai-problem-card">
              <div className="sensai-problem-icon sensai-icon-red">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="1.5"/><path d="M13 7L7 13M7 7L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <h3>Brand Damage</h3>
              <p>Constant discounting trains retailers and consumers to wait for deals.</p>
              <div className="sensai-problem-stat">
                <span className="sensai-val">Long-term</span>
                <span className="sensai-desc">value erosion</span>
              </div>
            </div>
          </div>
        </section>

        <div className="sensai-divider"><hr/></div>

        {/* SOLUTION */}
        <section id="solution" className="sensai-section">
          <span className="sensai-section-label sensai-label-green sensai-reveal">The Solution</span>
          <h2 className="sensai-section-title sensai-reveal">
            Demand Orchestration:<br/>The SensAI Approach
          </h2>
          <p className="sensai-section-sub sensai-reveal">
            Instead of pushing products with discounts, we pull demand through influencer marketing &mdash; perfectly timed to your inventory needs.
          </p>

          <div className="sensai-approach-grid sensai-reveal">
            <div className="sensai-approach-tabs">
              {[
                { id: 'problem-tab', label: 'The Problem', desc: '€1.3B write-off', iconBg: 'var(--red-dim)', iconColor: 'var(--red)', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2L2 14H14L8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg> },
                { id: 'old-tab', label: 'The Old Way', desc: 'Brand damage + lost margin', iconBg: 'var(--amber-dim)', iconColor: 'var(--amber)', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2"/><path d="M8 5V8L10 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg> },
                { id: 'new-tab', label: 'The SensAI Way', desc: 'Demand-driven solution', iconBg: 'var(--accent-dim)', iconColor: 'var(--accent)', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg> },
                { id: 'amp-tab', label: 'Amplification', desc: 'Scale what works', iconBg: 'var(--accent-dim)', iconColor: 'var(--accent)', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2V14M4 6L8 2L12 6M4 10L8 14L12 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
                { id: 'loop-tab', label: 'Closed Loop', desc: 'Continuous learning', iconBg: 'var(--accent-dim)', iconColor: 'var(--accent)', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 4C12 4 10.5 2.5 8 2.5C5.5 2.5 3 4.5 3 7.5C3 10.5 5.5 13.5 8 13.5C10.5 13.5 12 12 12 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><path d="M12 2V5H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
              ].map(tab => (
                <button
                  key={tab.id}
                  className={`sensai-approach-tab ${activeTab === tab.id ? 'sensai-tab-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="sensai-tab-icon" style={{ background: tab.iconBg, color: tab.iconColor }}>{tab.icon}</span>
                  <span>
                    {tab.label}
                    <span className="sensai-tab-desc" style={{ display: 'block' }}>{tab.desc}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className={`sensai-approach-content ${activeTab === 'problem-tab' ? 'sensai-content-active' : ''}`}>
              <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3L3 21H21L12 3Z" stroke="var(--red)" strokeWidth="1.5" strokeLinejoin="round"/><path d="M12 9V13M12 16V16.01" stroke="var(--red)" strokeWidth="1.5" strokeLinecap="round"/></svg>
                The Problem
              </h3>
              <p>CPG brands with short shelf-life products face a constant battle against expiration. Every unsold unit is pure loss &mdash; and the industry writes off &euro;1.3 billion annually.</p>
              <div className="sensai-callout-box">
                <div className="sensai-callout-label" style={{ color: 'var(--red)' }}>Key Outcome</div>
                <div className="sensai-callout-value" style={{ color: 'var(--red)' }}>&euro;1.3B annual write-offs across the industry</div>
              </div>
            </div>

            <div className={`sensai-approach-content ${activeTab === 'old-tab' ? 'sensai-content-active' : ''}`}>
              <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="var(--amber)" strokeWidth="1.5"/><path d="M12 7V12L15 15" stroke="var(--amber)" strokeWidth="1.5" strokeLinecap="round"/></svg>
                The Old Way
              </h3>
              <p>Connect with retailers, offer 50% discount, hope they take it. You lose margin AND damage your brand with constant discounting.</p>
              <div className="sensai-callout-box">
                <div className="sensai-callout-label" style={{ color: 'var(--amber)' }}>Key Outcome</div>
                <div className="sensai-callout-value" style={{ color: 'var(--amber)' }}>Brand damage + Lost margin</div>
              </div>
            </div>

            <div className={`sensai-approach-content ${activeTab === 'new-tab' ? 'sensai-content-active' : ''}`}>
              <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 12.5L9.5 18L20 6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                The SensAI Way
              </h3>
              <p>Detect at-risk inventory early, match with relevant influencers, and create authentic demand that moves product at full price &mdash; while building brand love.</p>
              <div className="sensai-callout-box">
                <div className="sensai-callout-label" style={{ color: 'var(--accent)' }}>Key Outcome</div>
                <div className="sensai-callout-value" style={{ color: 'var(--accent)' }}>Full-price sales + Brand building</div>
              </div>
            </div>

            <div className={`sensai-approach-content ${activeTab === 'amp-tab' ? 'sensai-content-active' : ''}`}>
              <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3V21M7 8L12 3L17 8M7 16L12 21L17 16" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Amplification
              </h3>
              <p>When a campaign resonates, double down. Real-time performance data lets you scale winning content instantly &mdash; redirecting budget from underperformers to top creators.</p>
              <div className="sensai-callout-box">
                <div className="sensai-callout-label" style={{ color: 'var(--accent)' }}>Key Outcome</div>
                <div className="sensai-callout-value" style={{ color: 'var(--accent)' }}>3x average ROI through smart scaling</div>
              </div>
            </div>

            <div className={`sensai-approach-content ${activeTab === 'loop-tab' ? 'sensai-content-active' : ''}`}>
              <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 5C17 5 14.5 3 12 3C7.5 3 4 7 4 11.5C4 16 7.5 21 12 21C16.5 21 21 17 17 17" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/><path d="M17 3V6.5H13.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Closed Loop
              </h3>
              <p>Every campaign feeds data back into the system. We learn which creators, formats, and timing drive the most velocity &mdash; making every future campaign smarter.</p>
              <div className="sensai-callout-box">
                <div className="sensai-callout-label" style={{ color: 'var(--accent)' }}>Key Outcome</div>
                <div className="sensai-callout-value" style={{ color: 'var(--accent)' }}>Continuously improving performance</div>
              </div>
            </div>
          </div>
        </section>

        <div className="sensai-divider"><hr/></div>

        {/* CLOSED-LOOP SYSTEM */}
        <section id="system" className="sensai-section sensai-loop-section">
          <span className="sensai-section-label sensai-label-green sensai-reveal">The System</span>
          <h2 className="sensai-section-title sensai-reveal">The Closed-Loop System</h2>
          <p className="sensai-section-sub sensai-reveal">
            Every decision makes the platform smarter. That&rsquo;s the power of continuous learning.
          </p>

          <div className="sensai-loop-steps sensai-reveal">
            {[
              { num: '01', title: 'Detect', desc: 'Scan supply chain & trends', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
              { num: '02', title: 'Evaluate', desc: 'Inventory positions', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 12H16M8 15H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
              { num: '03', title: 'Orchestrate', desc: 'Launch campaigns', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 4L4 8L12 12L20 8L12 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M4 12L12 16L20 12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M4 16L12 20L20 16" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg> },
              { num: '04', title: 'Measure', desc: 'Track outcomes', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 18L8 14L12 16L16 10L20 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="20" cy="6" r="2" stroke="currentColor" strokeWidth="1.5"/></svg> },
              { num: '05', title: 'Learn', desc: 'Improve outcomes', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M15 3.5C15 3.5 16.5 6 17 8C17.5 10 21 12 21 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
            ].map(step => (
              <div key={step.num} className="sensai-loop-step">
                <span className="sensai-loop-step-number">{step.num}</span>
                <div className="sensai-loop-step-icon">{step.icon}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="sensai-divider"><hr/></div>

        {/* BUILT FOR */}
        <section className="sensai-section">
          <div style={{ textAlign: 'center' }}>
            <span className="sensai-section-label sensai-label-green sensai-reveal">Who It&rsquo;s For</span>
            <h2 className="sensai-section-title sensai-reveal">Built for Modern CPG Brands</h2>
            <p className="sensai-section-sub sensai-reveal" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
              Products that can't wait. Markets that won't slow down.
            </p>
          </div>

          <div className="sensai-brands-grid sensai-reveal">
            <div className="sensai-brand-card">
              <div className="sensai-brand-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8" stroke="var(--accent)" strokeWidth="1.5"/><path d="M11 7V15M8 10L11 7L14 10" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h3>Short Shelf Life</h3>
              <p>RTD beverages, fresh snacks, supplements</p>
            </div>
            <div className="sensai-brand-card">
              <div className="sensai-brand-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 18L8 14L12 16L15 11L18 7" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h3>Trend-Sensitive</h3>
              <p>Fitness, wellness, seasonal products</p>
            </div>
            <div className="sensai-brand-card">
              <div className="sensai-brand-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="4" y="4" width="14" height="14" rx="3" stroke="var(--accent)" strokeWidth="1.5"/><circle cx="8" cy="11" r="1.5" fill="var(--accent)"/><circle cx="14" cy="11" r="1.5" fill="var(--accent)"/><path d="M11 4V7" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <h3>Influencer-Ready</h3>
              <p>Products that photograph well</p>
            </div>
          </div>
        </section>

        <div className="sensai-divider"><hr/></div>

        {/* TESTIMONIAL */}
        <section className="sensai-section">
          <div className="sensai-testimonial-wrapper sensai-reveal">
            <div className="sensai-testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <blockquote className="sensai-testimonial-quote">
              &ldquo;This is the bridge between supply chain and marketing that the industry has been missing. Finally, we can turn inventory problems into growth opportunities.&rdquo;
            </blockquote>
            <p className="sensai-testimonial-author">&mdash; Early Access Partner, European CPG Brand</p>
          </div>
        </section>

        <div className="sensai-divider"><hr/></div>

        {/* CTA / WAITLIST */}
        <section id="waitlist" className="sensai-section sensai-cta-section">
          <div className="sensai-cta-icon sensai-reveal">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 4L10 14H18L14 24" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="sensai-reveal">Join the Waitlist</h2>
          <p className="sensai-section-sub sensai-reveal">
            Be among the first to transform your inventory challenges into growth opportunities.
          </p>
          <form className="sensai-cta-form sensai-reveal" onSubmit={handleWaitlistSubmit}>
            <input type="email" placeholder="Enter your work email" required />
            <input type="text" placeholder="Company name (optional)" />
            <button type="submit">Request Early Access</button>
          </form>
          <p className="sensai-cta-note sensai-reveal">No spam. We&rsquo;ll notify you when we&rsquo;re ready to onboard.</p>
        </section>

        {/* FOOTER */}
        <footer className="sensai-footer">
          <div className="sensai-footer-brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="6" fill="#00c896"/>
              <path d="M7 12.5L10.5 16L17 8.5" stroke="#08090a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            SensAI
          </div>
          <div className="sensai-footer-right">
            Demand Orchestration for Modern CPG Brands &middot; &copy; 2026 SensAI. All rights reserved.
          </div>
        </footer>
      </div>
    </>
  );
}
