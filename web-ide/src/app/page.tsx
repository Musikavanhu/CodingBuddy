"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useMachine } from "@xstate/react";
import { ideMachine } from "@/lib/fsm/ideMachine";
import { Editor } from "@/features/editor/Editor";
import { Terminal, TerminalRef } from "@/features/terminal/Terminal";
import { SkillTree } from "@/features/skill-tree/SkillTree";
import { MissionBriefing } from "@/features/mission/MissionBriefing";
import { Header } from "@/features/header/Header";
import { AssessmentReport } from "@/features/assessment/AssessmentReport";
import { missions, missionEdges } from "@/lib/curriculum/missions";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Play, CheckCircle, RotateCcw } from "lucide-react";
import { getWebContainer } from "@/lib/sandbox/webcontainer";
import { validateCode } from "@/features/editor/linter";
import { calculateXP, XPResult } from "@/lib/gamification/xp";
import {
  saveCode, loadCode,
  saveCompletedNodes, loadCompletedNodes,
  saveXP, loadXP,
} from "@/lib/vfs/vfs";

const TOTAL_MISSIONS = Object.keys(missions).length;

export default function IDEPage() {
  const [state, send] = useMachine(ideMachine);

  // Persisted state — hydrated from IndexedDB on mount
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);
  const [xp, setXP] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  // Active session state
  const [activeNodeId, setActiveNodeId] = useState<string>('1');
  const [code, setCode] = useState(missions['1'].starterCode);
  const [attemptedNodes, setAttemptedNodes] = useState<Set<string>>(new Set());

  // Assessment report
  const [report, setReport] = useState<{
    passed: boolean;
    xp: XPResult | null;
    violations: string[];
    missionTitle: string;
  } | null>(null);

  const terminalRef = useRef<TerminalRef>(null);
  const activeMission = missions[activeNodeId];

  const getMissionStatus = useCallback((id: string): 'locked' | 'in-progress' | 'completed' => {
    if (completedNodes.includes(id)) return 'completed';
    const prereqs = missionEdges.filter(e => e.target === id).map(e => e.source);
    if (prereqs.length === 0 || prereqs.every(p => completedNodes.includes(p))) return 'in-progress';
    return 'locked';
  }, [completedNodes]);

  const activeStatus = getMissionStatus(activeNodeId);

  // Hydrate from IndexedDB on first mount
  useEffect(() => {
    (async () => {
      const [savedNodes, savedXP, savedCode] = await Promise.all([
        loadCompletedNodes(),
        loadXP(),
        loadCode('1'),
      ]);
      setCompletedNodes(savedNodes);
      setXP(savedXP);
      if (savedCode) setCode(savedCode);
      setHydrated(true);
    })();
  }, []);

  // Boot FSM
  useEffect(() => {
    if (state.value === "initializing") send({ type: "BOOT_SANDBOX" });
  }, [state.value, send]);

  // Autosave code to IDB
  useEffect(() => {
    if (hydrated) saveCode(activeNodeId, code);
  }, [code, activeNodeId, hydrated]);

  const onNodeSelect = async (id: string) => {
    setActiveNodeId(id);
    const saved = await loadCode(id);
    setCode(saved ?? missions[id]?.starterCode ?? '// Module locked');
  };

  const runCode = async () => {
    if (state.value !== "ready") return;
    send({ type: "EXECUTE" });
    try {
      const wc = await getWebContainer();
      await wc.fs.writeFile('index.js', code);
      terminalRef.current?.executeCommand('node index.js');
      setTimeout(() => send({ type: "EXECUTION_COMPLETE" }), 500);
    } catch (err: any) {
      send({ type: "ERROR", error: err });
    }
  };

  const submitCode = async () => {
    if (state.value !== "ready" || activeStatus === 'locked') return;
    send({ type: "SUBMIT" });

    const isFirstAttempt = !attemptedNodes.has(activeNodeId);
    setAttemptedNodes(prev => new Set([...prev, activeNodeId]));

    const violations = validateCode(code).map(m => m.message);
    const hasViolations = violations.length > 0;

    try {
      const wc = await getWebContainer();
      await wc.fs.writeFile('index.js', code);

      const testCode = `
        const fs = require('fs');
        const code = fs.readFileSync('./index.js', 'utf-8');
        console.log('\\x1b[36m[SYSTEM] Commencing aerospace validation suite...\\x1b[0m');
        setTimeout(() => {
          try {
            ${activeMission.testAssertion}
            require('./index.js');
            console.log('\\x1b[32m[SYSTEM] ✓ ASSESSMENT PASSED\\x1b[0m');
            process.exit(0);
          } catch (err) {
            console.error('\\x1b[31m[SYSTEM] ✗ ASSESSMENT FAILED:\\x1b[0m', err.message);
            process.exit(1);
          }
        }, 800);
      `;
      await wc.fs.writeFile('__test.js', testCode);
      terminalRef.current?.executeCommand('node __test.js');

      setTimeout(async () => {
        const xpResult = calculateXP(activeMission, hasViolations, isFirstAttempt);
        const newXP = xp + xpResult.total;
        const newCompleted = [...new Set([...completedNodes, activeNodeId])];

        setXP(newXP);
        setCompletedNodes(newCompleted);
        await Promise.all([saveXP(newXP), saveCompletedNodes(newCompleted)]);

        send({ type: "ASSESSMENT_PASSED" });
        setReport({ passed: true, xp: xpResult, violations, missionTitle: activeMission.title });
      }, 2500);

    } catch (err: any) {
      send({ type: "ASSESSMENT_FAILED" });
      setReport({ passed: false, xp: null, violations, missionTitle: activeMission.title });
    }
  };

  const resetMission = () => {
    const starter = missions[activeNodeId]?.starterCode ?? '';
    setCode(starter);
    saveCode(activeNodeId, starter);
  };

  if (!hydrated) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          <p className="text-xs text-muted font-mono uppercase tracking-widest">Initializing VFS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-foreground font-sans overflow-hidden">
      {/* NASA Mission Control Header */}
      <Header
        xp={xp}
        completedCount={completedNodes.length}
        totalMissions={TOTAL_MISSIONS}
        fsmState={typeof state.value === 'string' ? state.value : 'initializing'}
        sandboxReady={state.value === 'ready' || state.value === 'executing_code' || state.value === 'assessing_code'}
      />

      {/* 3-Column Workspace */}
      <div className="flex-1 flex p-2 pt-1.5 gap-2 min-h-0 overflow-hidden">

        {/* LEFT: Mission Map */}
        <div className="w-[230px] flex-shrink-0 h-full rounded-lg border border-border overflow-hidden shadow-xl">
          <SkillTree
            completedNodes={completedNodes}
            activeNodeId={activeNodeId}
            onNodeSelect={onNodeSelect}
          />
        </div>

        {/* MIDDLE: Mission Briefing */}
        <div className="w-[360px] flex-shrink-0 h-full rounded-lg border border-border overflow-hidden shadow-xl bg-panel">
          <MissionBriefing mission={activeMission} status={activeStatus} />
        </div>

        {/* RIGHT: Editor + Terminal */}
        <div className="flex-1 min-w-0 flex flex-col gap-2 h-full">

          {/* Editor */}
          <div className="flex-1 rounded-lg border border-border overflow-hidden shadow-xl flex flex-col bg-panel min-h-0">
            <div className="h-10 border-b border-border bg-panel flex items-center px-3 justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted/60">index.js</span>
                {activeStatus === 'completed' && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-success/10 text-success border border-success/30 font-bold">COMPLETE</span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={resetMission} title="Reset to starter code"
                  className="flex items-center px-2 py-1 text-muted hover:text-foreground rounded text-xs transition-colors hover:bg-white/5">
                  <RotateCcw size={12} />
                </button>
                <button onClick={runCode} disabled={state.value !== "ready"}
                  className="flex items-center gap-1.5 px-3 py-1 bg-accent/10 hover:bg-accent/20 text-accent rounded text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors border border-accent/20">
                  <Play size={12} />
                  {state.value === "executing_code" ? "RUNNING..." : "EXECUTE"}
                </button>
                <button onClick={submitCode} disabled={state.value !== "ready" || activeStatus === 'locked'}
                  className="flex items-center gap-1.5 px-3 py-1 bg-success/10 hover:bg-success/20 text-success rounded text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors border border-success/20">
                  <CheckCircle size={12} />
                  {state.value === "assessing_code" ? "ASSESSING..." : "SUBMIT"}
                </button>
              </div>
            </div>
            <div className="flex-1 relative min-h-0">
              <ErrorBoundary name="Editor Runtime">
                <Editor code={code} onChange={(v) => setCode(v || "")} />
              </ErrorBoundary>
            </div>
          </div>

          {/* Terminal */}
          <div className="h-52 flex-shrink-0 rounded-lg border border-border overflow-hidden shadow-xl flex flex-col bg-panel">
            <div className="h-8 border-b border-border bg-panel/50 flex items-center px-4 shrink-0">
              <span className="text-[9px] font-mono text-muted uppercase tracking-widest">System Telemetry</span>
              <div className="ml-auto flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${
                  state.value === 'ready' || state.value === 'executing_code' ? 'bg-success shadow-[0_0_6px_rgba(34,197,94,0.7)]'
                  : state.value === 'error' ? 'bg-danger shadow-[0_0_6px_rgba(239,68,68,0.7)]'
                  : 'bg-accent animate-pulse'
                }`} />
                <span className="text-[9px] text-muted font-mono uppercase">
                  {typeof state.value === 'string' ? state.value.replace(/_/g, ' ') : 'initializing'}
                </span>
              </div>
            </div>
            <div className="flex-1 relative">
              <ErrorBoundary name="Terminal Initialization">
                <Terminal ref={terminalRef}
                  onReady={() => send({ type: 'SANDBOX_READY' })}
                  onError={(err) => send({ type: 'ERROR', error: err })}
                />
              </ErrorBoundary>
            </div>
          </div>
        </div>
      </div>

      {/* Assessment Report slide-over */}
      <AssessmentReport result={report} onClose={() => setReport(null)} />
    </div>
  );
}
