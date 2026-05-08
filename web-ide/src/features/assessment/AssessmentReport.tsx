"use client";

import { XPResult } from '@/lib/gamification/xp';
import { CheckCircle, XCircle, AlertTriangle, Zap, X } from 'lucide-react';

interface AssessmentReportProps {
  result: {
    passed: boolean;
    xp: XPResult | null;
    violations: string[];
    missionTitle: string;
  } | null;
  onClose: () => void;
}

export function AssessmentReport({ result, onClose }: AssessmentReportProps) {
  if (!result) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-[400px] bg-panel border-l border-border z-50 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className={`h-16 flex items-center px-5 gap-3 border-b border-border flex-shrink-0 ${result.passed ? 'bg-success/10' : 'bg-danger/10'}`}>
          {result.passed
            ? <CheckCircle size={22} className="text-success flex-shrink-0" />
            : <XCircle size={22} className="text-danger flex-shrink-0" />
          }
          <div className="flex-1">
            <div className={`text-sm font-bold ${result.passed ? 'text-success' : 'text-danger'}`}>
              {result.passed ? 'ASSESSMENT PASSED' : 'ASSESSMENT FAILED'}
            </div>
            <div className="text-[11px] text-muted">{result.missionTitle}</div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/10 text-muted hover:text-foreground transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* XP Breakdown */}
          {result.passed && result.xp && (
            <div className="rounded-md border border-success/20 bg-success/5 p-4 space-y-2">
              <div className="flex items-center gap-2 text-success font-bold text-xs uppercase tracking-wider mb-3">
                <Zap size={12} />
                Experience Points Awarded
              </div>
              {result.xp.breakdown.map((line, i) => (
                <div key={i} className="flex items-center justify-between text-xs font-mono">
                  <span className="text-foreground/80">{line}</span>
                </div>
              ))}
              <div className="border-t border-success/20 pt-2 mt-2 flex items-center justify-between">
                <span className="text-xs font-bold text-success uppercase tracking-wider">Total Earned</span>
                <span className="text-lg font-bold text-success">+{result.xp.total} XP</span>
              </div>
            </div>
          )}

          {/* Code Quality — Linter Violations */}
          <div className="rounded-md border border-border p-4 space-y-2">
            <div className="flex items-center gap-2 text-muted font-bold text-xs uppercase tracking-wider mb-3">
              <AlertTriangle size={12} />
              Code Quality Analysis
            </div>
            {result.violations.length === 0 ? (
              <div className="flex items-center gap-2 text-success text-sm">
                <CheckCircle size={14} />
                <span>No aerospace rule violations detected. Clean code bonus awarded.</span>
              </div>
            ) : (
              <div className="space-y-2">
                {result.violations.map((v, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 rounded bg-danger/5 border border-danger/20 text-xs">
                    <XCircle size={12} className="text-danger mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/80 leading-relaxed">{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Status Summary */}
          {!result.passed && (
            <div className="rounded-md border border-accent/20 bg-accent/5 p-4 text-sm text-foreground/80 leading-relaxed">
              <div className="font-bold text-accent text-xs uppercase tracking-wider mb-2">Debug Guidance</div>
              Review the error message in the terminal, fix your code, and click SUBMIT again. Each reattempt does not award the first-attempt bonus, so study the mission objectives carefully before retrying.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-border flex-shrink-0">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-md border border-border hover:bg-white/5 text-sm text-muted hover:text-foreground transition-colors font-semibold"
          >
            Close Report
          </button>
        </div>
      </div>
    </>
  );
}
