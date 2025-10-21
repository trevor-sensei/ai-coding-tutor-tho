"use client";
import { useState } from "react";
import type { Task, } from "@aict/core";

export default function ChatPanel({task}:{task:Task}){
  const [dialog, setDialog] = useState([{role:"assistant", content:"What is the smallest next step?"}] as any[]);
  const [hintLevel, setHintLevel] = useState<1|2|3>(1);
  const [thinking, setThinking] = useState(false);
  const [revealed, setRevealed] = useState(false);

  async function askTutor(userMsg?: string){
    setThinking(true);
    const payload = { task, dialog: dialog as any, failingTests: [], hintLevel };
    const res = await fetch("/api/tutor",{method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(payload)});
    const data = await res.json();
    setDialog(d => [...d, {role:"assistant", content: data.message, hint_level: data.hintLevel}]);
    setThinking(false);
  }

  function requestReveal(){
    // Gate: require user to confirm they want the 5-line pattern
    setRevealed(true);
    setHintLevel(3);
  }

  return (
    <div>
      <div style={{display:"flex", gap:8, alignItems:"center", marginBottom:8}}>
        <label>Hint level:</label>
        <select value={hintLevel} onChange={e=>setHintLevel(Number(e.target.value) as any)}>
          <option value={1}>1 (concept)</option>
          <option value={2}>2 (APIs)</option>
          <option value={3}>3 (≤5 lines)</option>
        </select>
        {!revealed && (
          <button onClick={requestReveal} title="Show 5-line solution pattern">Reveal pattern (gated)</button>
        )}
        <button onClick={()=>askTutor()} disabled={thinking}>{thinking? "Thinking..." : "Ask tutor"}</button>
      </div>
      <div style={{border:"1px solid #ddd", background:"#fafafa", padding:8, height:260, overflow:"auto"}}>
        {dialog.map((m,i)=>(
          <div key={i} style={{marginBottom:8}}>
            <div><strong>{m.role === "assistant" ? "Tutor" : "You"}:</strong></div>
            <div>{m.content}</div>
          </div>
        ))}
      </div>
      <details style={{marginTop:8}}>
        <summary>Task prompt & first hint</summary>
        <p><strong>{task.prompt}</strong></p>
        <ul>{task.requirements.map(r=><li key={r}>{r}</li>)}</ul>
        <p><strong>Hint L1:</strong> {task.hints.find(h=>h.level===1)?.text}</p>
      </details>
    </div>
  );
}
