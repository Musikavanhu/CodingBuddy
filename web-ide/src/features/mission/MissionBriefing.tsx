"use client";

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Mission } from '@/lib/curriculum/missions';
import { Target, Info, CheckSquare, BookOpen, Lightbulb, AlertTriangle } from 'lucide-react';

interface MissionBriefingProps {
  mission: Mission | null;
  status: 'locked' | 'in-progress' | 'completed';
}

type Tab = 'briefing' | 'theory' | 'tips';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'briefing', label: 'Mission', icon: <Target size={11} /> },
  { id: 'theory',   label: 'Theory',  icon: <BookOpen size={11} /> },
  { id: 'tips',     label: 'Tips',    icon: <Lightbulb size={11} /> },
];

export function MissionBriefing({ mission, status }: MissionBriefingProps) {
  const [activeTab, setActiveTab] = useState<Tab>('briefing');

  if (!mission) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-muted p-6 text-center bg-panel">
        <Target size={48} className="mb-4 opacity-20" />
        <p className="text-sm">Select a node from the Mission Map to view its briefing.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-panel overflow-hidden">
      {/* Header */}
      <div className="h-10 border-b border-border bg-panel/50 flex items-center px-4 shrink-0 justify-between">
        <span className="text-[9px] font-bold uppercase tracking-widest text-muted">Mission Briefing</span>
        <div className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
          status === 'completed' ? 'bg-success/20 text-success' :
          status === 'locked'    ? 'bg-panel border border-border text-muted' :
          'bg-accent/20 text-accent animate-pulse'
        }`}>
          {status}
        </div>
      </div>

      {/* Tab Bar */}
      {status !== 'locked' && (
        <div className="flex border-b border-border shrink-0">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === t.id
                  ? 'border-accent text-accent'
                  : 'border-transparent text-muted hover:text-foreground'
              }`}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
        {status === 'locked' ? (
          <div className="flex items-center gap-3 p-4 rounded-md bg-panel border border-border text-muted">
            <Info className="shrink-0" size={18} />
            <p className="text-sm">This module is locked. Complete the prerequisite missions to access this classified data.</p>
          </div>
        ) : (
          <>
            {/* Mission Tab */}
            {activeTab === 'briefing' && (
              <div className="space-y-5">
                <h1 className="text-base font-bold text-foreground">{mission.title}</h1>
                <div className="prose-aerospace text-sm max-w-none">
                  <ReactMarkdown>{mission.briefing}</ReactMarkdown>
                </div>
                {mission.objectives.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-[9px] font-bold uppercase tracking-widest text-muted flex items-center gap-1.5">
                      <CheckSquare size={11} /> Objectives
                    </h3>
                    <ul className="space-y-1.5">
                      {mission.objectives.map((obj, i) => (
                        <li key={i} className="flex gap-2.5 text-sm text-foreground/90 p-2.5 rounded-md bg-background border border-border/50">
                          <div className="w-4 h-4 rounded-full border border-border flex items-center justify-center shrink-0 text-[9px] text-muted mt-0.5">{i + 1}</div>
                          <span className="leading-snug">{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Theory Tab */}
            {activeTab === 'theory' && (
              <div className="space-y-5">
                <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                  <BookOpen size={16} className="text-accent" /> Core Concepts
                </h2>
                <div className="prose-aerospace text-sm max-w-none">
                  <ReactMarkdown>{mission.theory ?? '_No theory content yet for this mission._'}</ReactMarkdown>
                </div>
              </div>
            )}

            {/* Tips Tab */}
            {activeTab === 'tips' && (
              <div className="space-y-4">
                <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                  <Lightbulb size={16} className="text-accent" /> Tips & Pitfalls
                </h2>
                {mission.tips && mission.tips.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-[9px] font-bold uppercase tracking-widest text-muted">Hints</h3>
                    {mission.tips.map((tip, i) => (
                      <div key={i} className="flex gap-2.5 p-3 rounded-md bg-accent/5 border border-accent/20 text-sm text-foreground/80">
                        <Lightbulb size={13} className="text-accent shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{tip}</span>
                      </div>
                    ))}
                  </div>
                )}
                {mission.pitfalls && mission.pitfalls.length > 0 && (
                  <div className="space-y-2 mt-4">
                    <h3 className="text-[9px] font-bold uppercase tracking-widest text-muted">Common Pitfalls</h3>
                    {mission.pitfalls.map((p, i) => (
                      <div key={i} className="flex gap-2.5 p-3 rounded-md bg-danger/5 border border-danger/20 text-sm text-foreground/80">
                        <AlertTriangle size={13} className="text-danger shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{p}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
