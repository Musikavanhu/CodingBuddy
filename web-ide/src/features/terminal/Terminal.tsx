"use client";

import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { Terminal as XTerm } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import { getWebContainer } from '@/lib/sandbox/webcontainer';
import '@xterm/xterm/css/xterm.css';
import { AlertCircle } from 'lucide-react';

export interface TerminalRef {
  executeCommand: (cmd: string) => void;
}

interface TerminalProps {
  onReady: () => void;
  onError: (err: Error) => void;
}

export const Terminal = forwardRef<TerminalRef, TerminalProps>(({ onReady, onError }, ref) => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);
  const shellInputRef = useRef<WritableStreamDefaultWriter<string> | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useImperativeHandle(ref, () => ({
    executeCommand: (cmd: string) => {
      if (shellInputRef.current) {
        shellInputRef.current.write(cmd + '\r');
      }
    }
  }));

  useEffect(() => {
    if (!terminalRef.current) return;

    const fitAddon = new FitAddon();
    const term = new XTerm({
      theme: {
        background: '#0f1115',
        foreground: '#e4e4e7',
        cursor: '#3b82f6'
      },
      fontFamily: 'var(--font-mono), monospace',
      fontSize: 14,
      convertEol: true,
    });
    
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);
    fitAddon.fit();
    xtermRef.current = term;

    let isMounted = true;
    
    const initSandbox = async () => {
      try {
        term.writeln('\x1b[34m[System]\x1b[0m Booting secure WebContainer sandbox...');
        const webcontainerInstance = await getWebContainer();
        
        if (!isMounted) return;
        term.writeln('\x1b[32m[System]\x1b[0m Sandbox ready. Starting jsh...');
        
        const process = await webcontainerInstance.spawn('jsh');
        
        process.output.pipeTo(
          new WritableStream({
            write(data) {
              term.write(data);
            }
          })
        );
        
        const input = process.input.getWriter();
        shellInputRef.current = input;
        
        term.onData((data) => {
          input.write(data);
        });
        
        if (isMounted) onReady();
        
      } catch (err: any) {
        if (isMounted) {
          console.error(err);
          setError(err);
          onError(err);
          term.writeln(`\x1b[31m[System Error]\x1b[0m Failed to boot sandbox: ${err.message}`);
        }
      }
    };
    
    initSandbox();
    
    const handleResize = () => fitAddon.fit();
    window.addEventListener('resize', handleResize);

    return () => {
      isMounted = false;
      window.removeEventListener('resize', handleResize);
      term.dispose();
    };
  }, []);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-panel text-danger p-4">
        <AlertCircle className="w-8 h-8 mb-2" />
        <h3 className="font-bold">Terminal Initialization Failed</h3>
        <p className="text-sm text-center opacity-80 mt-1">{error.message}</p>
        <p className="text-xs text-muted mt-4">Make sure you are not using an incognito window, as WebContainers require SharedArrayBuffer.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-2 bg-panel overflow-hidden relative">
      <div ref={terminalRef} className="w-full h-full absolute inset-0 pl-2 pt-2" />
    </div>
  );
});
