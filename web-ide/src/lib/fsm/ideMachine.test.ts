import { describe, it, expect } from 'vitest';
import { createActor } from 'xstate';
import { ideMachine } from './ideMachine';

describe('ideMachine', () => {
  it('should transition through the expected boot sequence', () => {
    const actor = createActor(ideMachine).start();

    // Initial state
    expect(actor.getSnapshot().value).toBe('initializing');

    // Boot sandbox
    actor.send({ type: 'BOOT_SANDBOX' });
    expect(actor.getSnapshot().value).toBe('booting_sandbox');

    // Sandbox ready
    actor.send({ type: 'SANDBOX_READY' });
    expect(actor.getSnapshot().value).toBe('ready');

    // Execute code
    actor.send({ type: 'EXECUTE' });
    expect(actor.getSnapshot().value).toBe('executing_code');

    // Execution complete
    actor.send({ type: 'EXECUTION_COMPLETE' });
    expect(actor.getSnapshot().value).toBe('ready');
  });

  it('should transition to error state and recover', () => {
    const actor = createActor(ideMachine).start();
    actor.send({ type: 'BOOT_SANDBOX' });
    
    const error = new Error('Boot failed');
    actor.send({ type: 'ERROR', error });
    
    expect(actor.getSnapshot().value).toBe('error');
    expect(actor.getSnapshot().context.error).toBe(error);

    // Retry
    actor.send({ type: 'RETRY' });
    expect(actor.getSnapshot().value).toBe('initializing');
    expect(actor.getSnapshot().context.error).toBeNull();
  });
});
