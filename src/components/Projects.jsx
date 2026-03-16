import React, { useState } from 'react';
import './Projects.css';

const INITIAL = [
  { id:1, num:'01', title:'Client Landing Pages', desc:'Multiple responsive, pixel-perfect landing pages built for clients with smooth animations, modern layouts and clean UI using HTML, CSS & JavaScript.', tags:['HTML5','CSS3','JavaScript'], color:'#00d4ff', icon:'🌐', featured:true, github:'https://github.com/Vanama-Nagarjuna' },
  { id:2, num:'02', title:'DSA Practice Tracker', desc:'Personal front-end tracker to monitor DSA problem-solving progress across arrays, trees, graphs, and dynamic programming topics.', tags:['HTML5','CSS3','JS'], color:'#7c3aed', icon:'🧠', featured:true, github:'https://github.com/Vanama-Nagarjuna' },
  { id:3, num:'03', title:'UI Component Library', desc:'Reusable UI components — buttons, cards, forms, modals — built from scratch in pure CSS & JavaScript. Designed for consistency and reusability.', tags:['CSS3','JavaScript'], color:'#10b981', icon:'🎨', featured:false, github:'https://github.com/Vanama-Nagarjuna' },
  { id:4, num:'04', title:'Student Portal UI', desc:'Clean front-end for a student portal interface — timetable, marks view, and attendance tracker. Built with focus on UX clarity.', tags:['HTML','CSS','JS'], color:'#f59e0b', icon:'📋', featured:false, github:'https://github.com/Vanama-Nagarjuna' },
];

const COLORS = ['#00d4ff','#7c3aed','#10b981','#f59e0b','#ec4899','#a78bfa'];
const ICONS = ['🚀','💡','🎯','⚡','🔧','🌟','📱','🎨','🛠️','💻','🗄️','🔬'];

export default function Projects() {
  const [projects, setProjects] = useState(INITIAL);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title:'', desc:'', tags:'', github:'' });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [colorIdx, setColorIdx] = useState(4);

  const submit = () => {
    if (!form.title.trim()) return;
    setSending(true);
    setTimeout(() => {
      const tags = form.tags.split(',').map(t=>t.trim()).filter(Boolean);
      const newP = {
        id: Date.now(), num: String(projects.length+1).padStart(2,'0'),
        title: form.title, desc: form.desc || 'A project I built.',
        tags: tags.length ? tags : ['Code'], color: COLORS[colorIdx % COLORS.length],
        icon: ICONS[Math.floor(Math.random()*ICONS.length)], featured: false,
        github: form.github || 'https://github.com/Vanama-Nagarjuna',
      };
      setProjects(p => [...p, newP]);
      setColorIdx(c => c+1); setSending(false); setDone(true);
    }, 1400);
  };

  const closeModal = () => { setModal(false); setDone(false); setSending(false); setForm({ title:'',desc:'',tags:'',github:'' }); };

  const featured = projects.filter(p=>p.featured);
  const rest = projects.filter(p=>!p.featured);

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="proj-top">
          <div>
            <div className="section-tag">Work</div>
            <h2 className="section-title">My <span className="grad">Projects</span></h2>
            <p style={{color:'var(--tm)',fontSize:13,marginTop:4}}>Front-end builds, UI pages &amp; more</p>
          </div>
          <button className="btn-primary" onClick={() => setModal(true)} style={{alignSelf:'flex-end'}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span>Add Project</span>
          </button>
        </div>

        {/* Featured row */}
        <div className="featured-row">
          {featured.map(p => (
            <div key={p.id} className="featured-card" style={{'--glow': p.color+'18'}}>
              <div className="fc-top">
                <div className="fc-num">{p.num} — Featured</div>
                <span className="fc-icon">{p.icon}</span>
              </div>
              <div className="fc-title">{p.title}</div>
              <div className="fc-desc">{p.desc}</div>
              <div className="fc-tags">{p.tags.map(t=><span key={t} className="fc-tag" style={{color:p.color,borderColor:`${p.color}40`,background:`${p.color}10`}}>{t}</span>)}</div>
              <div className="fc-links"><a href={p.github} target="_blank" rel="noopener noreferrer" className="fc-link"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>View Code</a></div>
            </div>
          ))}
        </div>

        {/* Small cards */}
        <div className="small-row">
          {rest.map(p => (
            <div key={p.id} className="small-card">
              <div className="sc-ico" style={{background:`${p.color}12`,border:`1px solid ${p.color}28`}}>{p.icon}</div>
              <div className="sc-num">{p.num}</div>
              <div className="sc-title">{p.title}</div>
              <div className="sc-desc">{p.desc}</div>
              <div className="sc-tags">{p.tags.slice(0,3).map(t=><span key={t} className="sc-tag" style={{color:p.color,borderColor:`${p.color}38`,background:`${p.color}0e`}}>{t}</span>)}</div>
              <div className="sc-links"><a href={p.github} target="_blank" rel="noopener noreferrer" className="sc-link">GitHub →</a></div>
            </div>
          ))}
          <div className="add-card" onClick={() => setModal(true)}>
            <div className="add-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></div>
            <div className="add-lbl">Add Project</div>
            <div className="add-sub">Upload your next build here</div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={e => e.target===e.currentTarget && closeModal()}>
          <div className="modal-box">
            <div className="modal-head"><span className="modal-title">Add New Project</span><button className="modal-close" onClick={closeModal}>✕</button></div>
            {!done ? (
              <div className="modal-form">
                <div className="mfg"><label>Title *</label><input placeholder="My Project" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
                <div className="mfg"><label>Description</label><textarea rows="3" placeholder="What does it do?" value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} /></div>
                <div className="mfg"><label>Tech Stack (comma separated)</label><input placeholder="HTML, CSS, JS, React" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} /></div>
                <div className="mfg"><label>GitHub Link</label><input placeholder="https://github.com/..." value={form.github} onChange={e=>setForm({...form,github:e.target.value})} /></div>
                <div style={{display:'flex',gap:12,marginTop:4}}>
                  <button className="btn-primary" style={{flex:1,justifyContent:'center'}} onClick={submit} disabled={sending}>
                    {sending ? <><span className="mini-spin"/>Adding...</> : <><span>Add Project</span></>}
                  </button>
                  <button className="btn-secondary" style={{padding:'12px 20px'}} onClick={closeModal}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="modal-success">
                <div className="ms-ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg></div>
                <div className="ms-title">Project Added!</div>
                <div className="ms-sub">{form.title} has been added to your portfolio.</div>
                <button className="btn-secondary" onClick={closeModal}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
