"use client";

import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from "react";

export const APP_IDS = ["about", "projects", "experience", "skills", "resume", "contact"] as const;
export type AppId = (typeof APP_IDS)[number];

/** open → (minimizing → minimized) | (closing → removed). Transitional states let CSS animate. */
export type WinStatus = "open" | "minimizing" | "minimized" | "closing";

/** Lets other apps deep-link into a window (e.g. Spotlight → a specific project). */
export type Payload = { target: string; nonce: number };

export type Win = {
  id: AppId;
  status: WinStatus;
  maximized: boolean;
  z: number;
  /** null = use the CSS default (centered + cascade offset) until the user drags it. */
  pos: { x: number; y: number } | null;
  cascade: number;
  payload?: Payload;
};

type State = { windows: Partial<Record<AppId, Win>>; zTop: number; nonce: number };

type Action =
  | { type: "open"; id: AppId; target?: string }
  | { type: "focus"; id: AppId }
  | { type: "close"; id: AppId }
  | { type: "remove"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "minimized"; id: AppId }
  | { type: "toggleMax"; id: AppId }
  | { type: "move"; id: AppId; x: number; y: number };

const isVisible = (w?: Win) => !!w && (w.status === "open" || w.status === "minimizing");

function update(state: State, id: AppId, patch: Partial<Win>): State {
  const w = state.windows[id];
  if (!w) return state;
  return { ...state, windows: { ...state.windows, [id]: { ...w, ...patch } } };
}

function reducer(state: State, action: Action): State {
  const w = state.windows[action.id];
  switch (action.type) {
    case "open": {
      const z = state.zTop + 1;
      const nonce = state.nonce + 1;
      const payload = action.target ? { target: action.target, nonce } : w?.payload;
      if (w) {
        return { ...update(state, action.id, { status: "open", z, payload }), zTop: z, nonce };
      }
      const cascade = Object.values(state.windows).filter(isVisible).length % 6;
      const win: Win = { id: action.id, status: "open", maximized: false, z, pos: null, cascade, payload };
      return { windows: { ...state.windows, [action.id]: win }, zTop: z, nonce };
    }
    case "focus": {
      if (!w || w.status !== "open" || w.z === state.zTop) return state;
      const z = state.zTop + 1;
      return { ...update(state, action.id, { z }), zTop: z };
    }
    case "close":
      return w ? update(state, action.id, { status: "closing" }) : state;
    case "remove": {
      // Ignore a stale removal if the window was reopened mid-animation.
      if (!w || w.status !== "closing") return state;
      const windows = { ...state.windows };
      delete windows[action.id];
      return { ...state, windows };
    }
    case "minimize":
      return w?.status === "open" ? update(state, action.id, { status: "minimizing" }) : state;
    case "minimized":
      return w?.status === "minimizing" ? update(state, action.id, { status: "minimized" }) : state;
    case "toggleMax":
      return w ? update(state, action.id, { maximized: !w.maximized }) : state;
    case "move":
      return w ? update(state, action.id, { pos: { x: action.x, y: action.y } }) : state;
  }
}

/** Visitors land on a desktop with the About window already open. */
const initialState: State = {
  windows: { about: { id: "about", status: "open", maximized: false, z: 1, pos: null, cascade: 0 } },
  zTop: 1,
  nonce: 0,
};

type Ctx = {
  windows: State["windows"];
  /** Topmost visible window: receives the "active" styling. */
  focused: AppId | null;
  open: (id: AppId, target?: string) => void;
  focus: (id: AppId) => void;
  close: (id: AppId) => void;
  remove: (id: AppId) => void;
  minimize: (id: AppId) => void;
  minimized: (id: AppId) => void;
  toggleMax: (id: AppId) => void;
  move: (id: AppId, x: number, y: number) => void;
};

const WindowContext = createContext<Ctx | null>(null);

export function WindowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const open = useCallback((id: AppId, target?: string) => dispatch({ type: "open", id, target }), []);
  const focus = useCallback((id: AppId) => dispatch({ type: "focus", id }), []);
  const close = useCallback((id: AppId) => dispatch({ type: "close", id }), []);
  const remove = useCallback((id: AppId) => dispatch({ type: "remove", id }), []);
  const minimize = useCallback((id: AppId) => dispatch({ type: "minimize", id }), []);
  const minimized = useCallback((id: AppId) => dispatch({ type: "minimized", id }), []);
  const toggleMax = useCallback((id: AppId) => dispatch({ type: "toggleMax", id }), []);
  const move = useCallback((id: AppId, x: number, y: number) => dispatch({ type: "move", id, x, y }), []);

  const focused = useMemo(() => {
    let top: Win | null = null;
    for (const w of Object.values(state.windows)) {
      if (w?.status === "open" && (!top || w.z > top.z)) top = w;
    }
    return top?.id ?? null;
  }, [state.windows]);

  const value = useMemo(
    () => ({ windows: state.windows, focused, open, focus, close, remove, minimize, minimized, toggleMax, move }),
    [state.windows, focused, open, focus, close, remove, minimize, minimized, toggleMax, move],
  );

  return <WindowContext.Provider value={value}>{children}</WindowContext.Provider>;
}

export function useWindows() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error("useWindows must be used inside <WindowProvider>");
  return ctx;
}
