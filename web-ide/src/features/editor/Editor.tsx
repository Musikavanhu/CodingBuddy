"use client";

import MonacoEditor, { OnMount } from '@monaco-editor/react';
import { validateCode } from './linter';

interface EditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
  language?: string;
}

export function Editor({ code, onChange, language = "javascript" }: EditorProps) {
  const handleEditorMount: OnMount = (editor, monaco) => {
    const model = editor.getModel();
    
    if (model) {
      const initialMarkers = validateCode(editor.getValue());
      monaco.editor.setModelMarkers(model, "aerospace-linter", initialMarkers);
      
      editor.onDidChangeModelContent(() => {
        const markers = validateCode(editor.getValue());
        monaco.editor.setModelMarkers(model, "aerospace-linter", markers);
      });
    }

    // Auto-focus so keyboard works immediately after mount
    editor.focus();
  };

  return (
    <div className="w-full h-full bg-[#1e1e1e] relative">
      <MonacoEditor
        height="100%"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={onChange}
        onMount={handleEditorMount}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: 'var(--font-mono), monospace',
          wordWrap: 'on',
          padding: { top: 16 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          // KEY FIX: Monaco's accessibility mode intercepts the spacebar to
          // show a tooltip ("Press Tab to move focus out of the editor").
          // Setting 'off' disables that interception and restores normal typing.
          accessibilitySupport: 'off',
          lineNumbers: 'on',
          renderLineHighlight: 'gutter',
          bracketPairColorization: { enabled: true },
          tabSize: 2,
          formatOnPaste: true,
        }}
        loading={
          <div className="flex items-center justify-center h-full text-muted absolute inset-0 z-10 bg-panel">
            <span className="animate-pulse text-xs font-mono uppercase tracking-widest">Initializing Monaco Engine...</span>
          </div>
        }
      />
    </div>
  );
}
