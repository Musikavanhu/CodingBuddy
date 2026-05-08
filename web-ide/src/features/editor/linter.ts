import * as acorn from 'acorn';
import * as walk from 'acorn-walk';

export interface MarkerData {
  severity: number;
  startLineNumber: number;
  startColumn: number;
  endLineNumber: number;
  endColumn: number;
  message: string;
}

export function validateCode(code: string): MarkerData[] {
  const markers: MarkerData[] = [];
  
  try {
    const ast = acorn.parse(code, { ecmaVersion: 2022, locations: true });

    walk.ancestor(ast, {
      WhileStatement(node: any) {
        if (node.test.type === 'Literal' && node.test.value === true) {
          markers.push({
            severity: 8, // 8 = Error in Monaco
            startLineNumber: node.loc.start.line,
            startColumn: node.loc.start.column + 1,
            endLineNumber: node.loc.end.line,
            endColumn: node.loc.end.column + 1,
            message: 'AEROSPACE RULE VIOLATION: Unbounded loop detected. All iterative loops must possess a fixed upper bound.',
          });
        }
      },
      CallExpression(node: any, ancestors: any[]) {
        // Check for recursion: is the CallExpression inside a FunctionDeclaration with the same name?
        if (node.callee.type === 'Identifier') {
          const calleeName = node.callee.name;
          for (let i = ancestors.length - 1; i >= 0; i--) {
            const ancestor = ancestors[i];
            if (ancestor.type === 'FunctionDeclaration' && ancestor.id?.name === calleeName) {
              markers.push({
                severity: 8,
                startLineNumber: node.loc.start.line,
                startColumn: node.loc.start.column + 1,
                endLineNumber: node.loc.end.line,
                endColumn: node.loc.end.column + 1,
                message: `AEROSPACE RULE VIOLATION: Recursion detected in function '${calleeName}'. Safety-critical architectures mandate bounded iterative control flow instead.`,
              });
              break;
            }
          }
        }
      },
      IfStatement(node: any, ancestors: any[]) {
        // Check for deep nesting (Rule: Limit control flow complexity)
        const ifCount = ancestors.filter(a => a.type === 'IfStatement').length;
        if (ifCount > 2) {
          markers.push({
            severity: 4, // 4 = Warning in Monaco
            startLineNumber: node.loc.start.line,
            startColumn: node.loc.start.column + 1,
            endLineNumber: node.loc.end.line,
            endColumn: node.loc.end.column + 1,
            message: 'AEROSPACE RULE VIOLATION: Deep nesting detected (>2 levels). Utilize guard clauses and early returns to simplify control flow.',
          });
        }
      }
    });

  } catch (err: any) {
    if (err.loc) {
      markers.push({
        severity: 8,
        startLineNumber: err.loc.line,
        startColumn: err.loc.column + 1,
        endLineNumber: err.loc.line,
        endColumn: err.loc.column + 2,
        message: `Syntax Error: ${err.message}`,
      });
    }
  }

  return markers;
}
