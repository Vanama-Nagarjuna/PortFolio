// Experience.jsx
import React, { useState } from 'react';
import './Experience.css';

const EXP_COLORS = ['#00d4ff','#7c3aed','#10b981','#f59e0b'];

export default function Experience() {
  const [list, setList] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title:'',company:'',start:'',end:'',type:'',points:'' });

  const submit = () => {
    if (!form.title || !form.company) return;
    const pts = form.points.split('\n').filter(Boolean);
    setList(l => [...l, { ...form, pts, id: Date.now(), color: EXP_COLORS[l.length % EXP_COLORS.length] }]);
    setForm({ title:'',company:'',start:'',end:'',type:'',points:'' });
    setModal(false);
  };

  return (
    <section className="exp-section" id="experience">
      <div className="container">
        <div className="exp-top">
          <div>
            <div className="section-tag">Journey</div>
            <h2 className="section-title">Experience</h2>
            <p style={{color:'var(--tm)',fontSize:13,marginTop:4}}>Your professional story — add it when you're ready</p>
          </div>
          {list.length > 0 && <button className="btn-secondary" onClick={() => setModal(true)} style={{alignSelf:'flex-end'}}>+ Add More</button>}
        </div>
        {list.length === 0 ? (
          <div className="exp-empty">
            <div className="exp-empty-ico"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg></div>
            <div className="exp-empty-title">No experience added yet</div>
            <div className="exp-empty-desc">Once you land your first role or internship, add it here. It will appear beautifully on your portfolio.</div>
            <button className="btn-primary" onClick={() => setModal(true)}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg><span>Add Experience</span></button>
          </div>
        ) : (
          <div className="exp-timeline">
            {list.map((item) => (
              <div key={item.id} className="exp-item">
                <div className="exp-dot" style={{ borderColor: item.color, background: `${item.color}15` }}><div className="exp-dot-inner" style={{ background: item.color }} /></div>
                <div className="exp-line" />
                <div className="card exp-card">
                  <div className="exp-card-top">
                    <div><div className="exp-role">{item.title}</div><div className="exp-company" style={{ color: item.color }}>{item.company}</div></div>
                    <div style={{textAlign:'right'}}><div className="exp-period">{item.start}{item.end ? ' – ' + item.end : ''}</div>{item.type && <div className="exp-type">{item.type}</div>}</div>
                  </div>
                  {item.pts.length > 0 && <ul className="exp-pts">{item.pts.map((pt,i)=><li key={i}><div className="exp-pt-dot" style={{background:item.color}}/>{pt}</li>)}</ul>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {modal && (
        <div className="modal-overlay" onClick={e => e.target===e.currentTarget && setModal(false)}>
          <div className="modal-box">
            <div className="modal-head"><span className="modal-title">Add Experience</span><button className="modal-close" onClick={() => setModal(false)}>✕</button></div>
            <div className="modal-form">
              <div className="mfg"><label>Job Title *</label><input placeholder="Software Developer" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
              <div className="mfg"><label>Company *</label><input placeholder="Company Name" value={form.company} onChange={e=>setForm({...form,company:e.target.value})} /></div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <div className="mfg"><label>Start</label><input placeholder="Jan 2025" value={form.start} onChange={e=>setForm({...form,start:e.target.value})} /></div>
                <div className="mfg"><label>End</label><input placeholder="Present" value={form.end} onChange={e=>setForm({...form,end:e.target.value})} /></div>
              </div>
              <div className="mfg"><label>Type</label><input placeholder="Full-time / Internship" value={form.type} onChange={e=>setForm({...form,type:e.target.value})} /></div>
              <div className="mfg"><label>Key Points (one per line)</label><textarea rows="3" placeholder="What did you work on?" value={form.points} onChange={e=>setForm({...form,points:e.target.value})} /></div>
              <div style={{display:'flex',gap:12}}>
                <button className="btn-primary" style={{flex:1,justifyContent:'center'}} onClick={submit}><span>Add</span></button>
                <button className="btn-secondary" style={{padding:'12px 20px'}} onClick={() => setModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
