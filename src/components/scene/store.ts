/** Tiny shared store between the scene player and the splash gate (no React state on scroll). */
export type ScenePhase = "idle" | "loading" | "ready" | "static";

type State = {
  phase: ScenePhase;
  loaded: number;
  total: number;
  /** The visitor may skip the wait: no progress for 8 s, or the whole wait over 30 s. */
  stalled: boolean;
  /** Set by the splash when it lets go, so the player can start smooth scroll at the right spot. */
  released: boolean;
};

const state: State = { phase: "idle", loaded: 0, total: 0, stalled: false, released: false };
const listeners = new Set<() => void>();

export const sceneStore = {
  get: () => state,
  set(patch: Partial<State>) {
    let changed = false;
    for (const k of Object.keys(patch) as (keyof State)[]) {
      if (state[k] !== patch[k]) {
        (state as Record<string, unknown>)[k] = patch[k];
        changed = true;
      }
    }
    if (changed) listeners.forEach((fn) => fn());
  },
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
  reset() {
    Object.assign(state, { phase: "idle", loaded: 0, total: 0, stalled: false, released: false });
  },
};
