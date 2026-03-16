import React, { useEffect, useRef } from 'react';
import './About.css';

const HIGHLIGHTS = [
  { icon:'☕', title:'Java Focused', desc:'Deep focus on Java — OOP, Collections, Exception Handling, Streams, and JDBC for backend development.' },
  { icon:'🧠', title:'DSA Every Day', desc:'Consistently solving problems on arrays, linked lists, trees, graphs, sorting and dynamic programming.' },
  { icon:'🗄️', title:'SQL & Databases', desc:'Strong foundation in SQL queries, joins, aggregation, normalization, and database design principles.' },
  { icon:'🔬', title:'Data Science Collab', desc:'MCA Data Science collaboration with TransOrg Analytics — working on real-world data-driven projects.' },
];

export default function About() {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) ref.current?.classList.add('visible'); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-wrapper" ref={ref}>
          <div className="about-left">
            <div className="section-tag">About Me</div>
            <h2 className="section-title">
              Aspiring <span className="grad">Software Engineer</span>
            </h2>
            <div className="about-tagline">
              Java &nbsp;·&nbsp; DSA &nbsp;·&nbsp; SQL &nbsp;·&nbsp; Backend Development
            </div>

            <p className="about-para">
              I'm <strong>Vanamala Nagarjuna</strong>, an MCA student specialising in <strong>Data Science</strong> at <strong>Takshashila University</strong>, Ongur (Tindivanam, Villupuram District, Tamil Nadu) — currently in a Data Science collaboration with <strong>TransOrg Analytics</strong>.
            </p>
            <p className="about-para">
              My primary focus is <strong>Software Engineering</strong> — specifically backend development using <strong>Java</strong>, <strong>JDBC</strong>, and <strong>SQL</strong>. I am actively practising <strong>Data Structures & Algorithms</strong> daily to strengthen my problem-solving and prepare for top engineering roles.
            </p>
            <p className="about-para">
              I have also built numerous front-end pages including client landing pages, which gives me a full-stack perspective. I believe clean code, strong fundamentals, and consistent practice are the foundation of every great software engineer.
            </p>

            <div className="about-info-grid">
              {[
                ['Degree','MCA — Data Science'],
                ['University','Takshashila University, Ongur'],
                ['Location','Tindivanam, Villupuram Dist., TN'],
                ['Collaboration','TransOrg Analytics'],
                ['Email','vanamalanagarjuna2002@gmail.com'],
                ['Phone','+91 9177454556'],
              ].map(([k,v]) => (
                <div key={k} className="info-row">
                  <span className="info-key">{k}</span>
                  <span className="info-val">{v}</span>
                </div>
              ))}
            </div>

            <div className="about-cta">
              <a href="https://www.linkedin.com/in/vanamalanagarjuna/" target="_blank" rel="noopener noreferrer" className="btn-primary"><span>LinkedIn Profile</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>
              <a href="https://github.com/Vanama-Nagarjuna" target="_blank" rel="noopener noreferrer" className="btn-secondary"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg><span>GitHub</span></a>
            </div>
          </div>

          <div className="about-right">
            <div className="highlights-grid">
              {HIGHLIGHTS.map(({ icon, title, desc }) => (
                <div key={title} className="highlight-card">
                  <div className="hl-icon">{icon}</div>
                  <div className="hl-title">{title}</div>
                  <div className="hl-desc">{desc}</div>
                </div>
              ))}
            </div>

            <div className="about-stats-row">
              {[['MCA','Data Science'],['TransOrg','Collaboration'],['Ongur','Tindivanam, TN']].map(([a,b]) => (
                <div key={a} className="astat">
                  <div className="astat-val grad">{a}</div>
                  <div className="astat-lbl">{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
