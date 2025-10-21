"use client";
import { useEffect, useState } from "react";
import tasksData from "../public/tasks.json";
import type { Task } from "@aict/core";
import ChatPanel from "./components/ChatPanel";

export default function Home() {
  const tasks = tasksData as Task[];
  const [active, setActive] = useState<Task>(tasks[0]);
  const [code, setCode] = useState(active.scaffold_files["app.js"] ?? "// app code");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCode(active.scaffold_files["app.js"] ?? "");
    setResult(null);
  }, [active]);

  async function runTests() {
    setLoading(true);
    const res = await fetch("/api/eval", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ task: active, code }) });
    const r = await res.json();
    setResult(r);
    setLoading(false);
  }

  return (
    <div style={{display:"grid", gridTemplateColumns:"260px 1fr", gap:16}}>
      <aside style={{borderRight:"1px solid #ddd", paddingRight:12}}>
        <h3>Tasks</h3>
        <ol>
          {tasks.map(t =>
            <li key={t.task_id} style={{marginBottom:8, cursor:"pointer"}} onClick={()=>setActive(t)}>
              <strong>{t.title}</strong><br/>
              <small>{t.prompt}</small>
            </li>
          )}
        </ol>
      </aside>
      <section style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
        <div>
          <h3>Editor (app.js)</h3>
          <textarea style={{width:"100%", height:300}} value={code} onChange={e=>setCode(e.target.value)} />
          <div style={{marginTop:8, display:"flex", gap:8}}>
            <button onClick={runTests} disabled={loading}>{loading? "Running..." : "Run tests"}</button>
          </div>
          {result && (
            <div style={{marginTop:8}}>
              <strong>Tests: {result.passed ? "✅ All passed" : "❌ Some failed"}</strong>
              <div>Passed: {result.passedIds.join(", ") || "—"}</div>
              <div>Failed: {result.failedIds.join(", ") || "—"}</div>
            </div>
          )}
        </div>
        <div>
          <h3>Chat</h3>
          <ChatPanel task={active} />
        </div>
      </section>
    </div>
  );
}
