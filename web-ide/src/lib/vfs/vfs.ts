/**
 * Virtual File System (VFS) — IndexedDB persistence layer.
 * Persists user code, progress, and XP across browser sessions.
 * Built on the `idb` wrapper for a clean Promise-based API.
 */
import { openDB, DBSchema, IDBPDatabase } from 'idb';

const DB_NAME = 'coding-buddy-vfs';
const DB_VERSION = 1;

interface VFSSchema extends DBSchema {
  code: {
    key: string; // missionId
    value: string; // code content
  };
  progress: {
    key: string; // 'completedNodes'
    value: string[]; // array of completed mission ids
  };
  xp: {
    key: string; // 'total'
    value: number;
  };
}

let dbPromise: Promise<IDBPDatabase<VFSSchema>> | null = null;

function getDB(): Promise<IDBPDatabase<VFSSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<VFSSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        db.createObjectStore('code');
        db.createObjectStore('progress');
        db.createObjectStore('xp');
      },
    });
  }
  return dbPromise;
}

// --- Code persistence ---

export async function saveCode(missionId: string, code: string): Promise<void> {
  const db = await getDB();
  await db.put('code', code, missionId);
}

export async function loadCode(missionId: string): Promise<string | undefined> {
  const db = await getDB();
  return db.get('code', missionId);
}

// --- Progress persistence ---

export async function saveCompletedNodes(nodes: string[]): Promise<void> {
  const db = await getDB();
  await db.put('progress', nodes, 'completedNodes');
}

export async function loadCompletedNodes(): Promise<string[]> {
  const db = await getDB();
  return (await db.get('progress', 'completedNodes')) ?? [];
}

// --- XP persistence ---

export async function saveXP(total: number): Promise<void> {
  const db = await getDB();
  await db.put('xp', total, 'total');
}

export async function loadXP(): Promise<number> {
  const db = await getDB();
  return (await db.get('xp', 'total')) ?? 0;
}
