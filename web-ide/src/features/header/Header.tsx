"use client";

import { getRank, getNextRankThreshold } from '@/lib/gamification/xp';
import { Cpu, Zap, Activity } from 'lucide-react';

interface HeaderProps {
  xp: number;
  completedCount: number;
  totalMissions: number;
  fsmState: string;
  sandboxReady: boolean;
}

export function Header({ xp, completedCount, totalMissions, fsmState, sandboxReady }: HeaderProps) {
  const rank = getRank(xp);
  const nextThreshold = getNextRankThreshold(xp);
  const prevThreshold = xp >= 2000 ? 1200 : xp >= 1200 ? 700 : xp >= 700 ? 350 : xp >= 350 ? 150 : xp >= 150 ? 50 : 0;
  const progressPercent = nextThreshold === prevThreshold ? 100 : Math.min(100, Math.round(((xp - prevThreshold) / (nextThreshold - prevThreshold)) * 100));

  const stateColor = fsmState === 'ready' ? '#22c55e'
    : fsmState === 'error' ? '#ef4444'
    : fsmState === 'assessing_code' ? '#f59e0b'
    : '#3b82f6';

  return (
    <header className="h-12 flex-shrink-0 flex items-center px-4 gap-6 border-b border-border bg-panel/80 backdrop-blur-sm z-20">
      {/* Left: Identity */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <div className="w-6 h-6 rounded bg-accent/20 border border-accent/50 flex items-center justify-center">
          <Cpu size={12} className="text-accent" />
        </div>
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-foreground uppercase leading-none">Coding Buddy</div>
          <div className="text-[8px] text-muted tracking-widest uppercase leading-none mt-0.5">Mission Control // Aerospace Training</div>
        </div>
      </div>

      <div className="h-6 w-px bg-border flex-shrink-0" />

      {/* Center: XP Bar */}
      <div className="flex-1 flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Zap size={12} style={{ color: rank.color }} />
          <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: rank.color }}>{rank.title}</span>
        </div>
        <div className="flex-1 min-w-0 max-w-xs">
          <div className="flex items-center justify-between mb-0.5">
            <span className="text-[9px] text-muted font-mono">{xp} XP</span>
            {xp < 2000 && <span className="text-[9px] text-muted font-mono">{nextThreshold} XP</span>}
          </div>
          <div className="h-1.5 bg-background rounded-full overflow-hidden border border-border/50">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%`, background: `linear-gradient(90deg, ${rank.color}99, ${rank.color})` }}
            />
          </div>
        </div>
        <span className="text-[9px] text-muted font-mono flex-shrink-0">{progressPercent}%</span>
      </div>

      <div className="h-6 w-px bg-border flex-shrink-0" />

      {/* Right: Telemetry Gauges */}
      <div className="flex items-center gap-4 flex-shrink-0">
        {/* Mission Counter */}
        <div className="flex items-center gap-1.5">
          <Activity size={11} className="text-muted" />
          <span className="text-[10px] text-muted font-mono">
            MISSIONS <span className="text-foreground font-bold">{completedCount}</span><span className="text-muted">/{totalMissions}</span>
          </span>
        </div>

        {/* FSM State Badge */}
        <div className="flex items-center gap-1.5 px-2 py-1 rounded border" style={{ borderColor: `${stateColor}40`, background: `${stateColor}10` }}>
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{
              backgroundColor: stateColor,
              boxShadow: sandboxReady ? `0 0 6px ${stateColor}` : 'none',
              animation: fsmState === 'booting_sandbox' || fsmState === 'assessing_code' || fsmState === 'executing_code' ? 'pulse 1.5s infinite' : 'none'
            }}
          />
          <span className="text-[9px] font-bold font-mono uppercase tracking-widest" style={{ color: stateColor }}>
            {fsmState.replace(/_/g, ' ')}
          </span>
        </div>
      </div>
    </header>
  );
}
