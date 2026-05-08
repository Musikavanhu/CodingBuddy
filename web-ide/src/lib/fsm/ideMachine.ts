import { setup } from 'xstate';

export const ideMachine = setup({
  types: {
    context: {} as {
      error: Error | null;
    },
    events: {} as
      | { type: 'BOOT_SANDBOX' }
      | { type: 'SANDBOX_READY' }
      | { type: 'EXECUTE' }
      | { type: 'EXECUTION_COMPLETE' }
      | { type: 'SUBMIT' }
      | { type: 'ASSESSMENT_PASSED' }
      | { type: 'ASSESSMENT_FAILED'; error?: Error }
      | { type: 'ERROR'; error: Error }
      | { type: 'RETRY' },
  },
  actions: {
    clearError: ({ context }) => {
      context.error = null;
    },
    setError: ({ context, event }) => {
      if (event.type === 'ERROR' || event.type === 'ASSESSMENT_FAILED') {
        context.error = event.error || new Error('Assessment Failed');
      }
    },
  },
}).createMachine({
  id: 'ide',
  initial: 'initializing',
  context: {
    error: null,
  },
  states: {
    initializing: {
      on: {
        BOOT_SANDBOX: 'booting_sandbox',
      },
    },
    booting_sandbox: {
      on: {
        SANDBOX_READY: 'ready',
        ERROR: {
          target: 'error',
          actions: 'setError',
        },
      },
    },
    ready: {
      on: {
        EXECUTE: 'executing_code',
        SUBMIT: 'assessing_code',
        ERROR: {
          target: 'error',
          actions: 'setError',
        },
      },
    },
    executing_code: {
      on: {
        EXECUTION_COMPLETE: 'ready',
        ERROR: {
          target: 'error',
          actions: 'setError',
        },
      },
    },
    assessing_code: {
      on: {
        ASSESSMENT_PASSED: 'ready',
        ASSESSMENT_FAILED: {
          target: 'ready',
          actions: 'setError',
        },
        ERROR: {
          target: 'error',
          actions: 'setError',
        },
      },
    },
    error: {
      on: {
        RETRY: {
          target: 'initializing',
          actions: 'clearError',
        },
      },
    },
  },
});
