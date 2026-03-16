import React from 'react';

export default function Loader() {
  return (
    <div style={{
      position:'fixed', inset:0, background:'#04070f',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      gap:'1.5rem', zIndex:9999, fontFamily:"'JetBrains Mono',monospace"
    }}>
      <div style={{ position:'relative', width:60, height:60 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            position:'absolute', inset:0, borderRadius:'50%',
            border:'2.5px solid transparent',
            borderTopColor:['#00d4ff','#7c3aed','#10b981'][i],
            animation:`spin ${1.2+i*0.2}s linear infinite`,
            transform:`scale(${1-i*0.22})`,
            animationDelay:`${-i*0.15}s`
          }}/>
        ))}
      </div>
      <p style={{ fontSize:12, color:'#3d4f7c', letterSpacing:'0.12em' }}>
        LOADING PORTFOLIO<span style={{ animation:'blink 1s step-end infinite' }}>...</span>
      </p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)rotate(scale(1))}}@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </div>
  );
}
