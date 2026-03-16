// Skills.jsx
import React, { useEffect, useRef } from 'react';
import './Skills.css';

const SKILLS = [
  { cat:'Core Java', color:'#00d4ff', items:[{n:'Java (OOP)',l:82},{n:'JDBC',l:75},{n:'Java Collections',l:78},{n:'Exception Handling',l:80}] },
  { cat:'Web Front-End', color:'#7c3aed', items:[{n:'HTML5',l:90},{n:'CSS3',l:88},{n:'JavaScript',l:80},{n:'React (Basics)',l:65}] },
  { cat:'Data & Algorithms', color:'#10b981', items:[{n:'DSA Problem Solving',l:72},{n:'SQL / MySQL',l:80},{n:'Python (Basic)',l:60},{n:'Pandas / NumPy',l:58}] },
];

const TAGS = ['Java','OOP','JDBC','SQL','DSA','HTML5','CSS3','JavaScript','React','Python','Pandas','NumPy','Git','GitHub','Data Science','Problem Solving'];

export default function Skills() {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        ref.current?.classList.add('visible');
        ref.current?.querySelectorAll('.sfill').forEach((b, i) => {
          setTimeout(() => { b.style.width = b.dataset.w + '%'; }, i * 70);
        });
      }
    }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="section-tag">Skills</div>
        <h2 className="section-title">Technical <span className="grad">Arsenal</span></h2>
        <p style={{color:'var(--tm)',fontSize:13,marginTop:4,marginBottom:'2.5rem'}}>My core technical stack and growing expertise</p>
        <div className="skills-grid" ref={ref}>
          {SKILLS.map(({ cat, color, items }) => (
            <div className="skill-card" key={cat}>
              <div className="skill-cat" style={{ color }}>{cat}</div>
              {items.map(({ n, l }) => (
                <div key={n} className="skill-row">
                  <div className="skill-top"><span className="skill-name">{n}</span><span className="skill-pct" style={{ color }}>{l}%</span></div>
                  <div className="skill-bg"><div className="sfill" data-w={l} style={{ background: `linear-gradient(90deg, ${color}, ${color}88)`, width: 0 }} /></div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="tag-cloud">
          {TAGS.map(t => <span key={t} className="tag-pill">{t}</span>)}
        </div>
      </div>
    </section>
  );
}
