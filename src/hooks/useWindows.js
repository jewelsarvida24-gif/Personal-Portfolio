import { useReducer } from 'react'
import { byId, chain } from '../data/tree'

// All open windows live here. Each window keeps a history (stack of node ids) like a file explorer.
const initial = { wins: [], nextId: 1, zTop: 10, placed: 0 }

function activeOf(wins) {
  const visible = wins.filter((w) => !w.min)
  if (!visible.length) return null
  return visible.reduce((a, b) => (b.z > a.z ? b : a)).id
}

function patch(state, id, change) {
  return { ...state, wins: state.wins.map((w) => (w.id === id ? { ...w, ...change(w) } : w)) }
}

function navigate(state, id, nodeId) {
  return patch(state, id, (w) => ({
    stack: [...w.stack.slice(0, w.idx + 1), nodeId],
    idx: w.idx + 1,
  }))
}

function reducer(state, a) {
  switch (a.type) {
    case 'open': {
      const z = state.zTop + 1
      const existing = state.wins.find((w) => w.home === a.id)
      if (existing) {
        return { ...state, zTop: z, wins: state.wins.map((w) => (w === existing ? { ...w, min: false, z } : w)) }
      }
      const node = byId[a.id]
      if (!node) return state
      const stack = chain(node).map((n) => n.id)
      const { w: sw, h: sh } = a.size
      const w = Math.min(820, sw - 190)
      const h = Math.min(640, sh - 40)
      const x = Math.min(130 + state.placed * 30, Math.max(8, sw - w - 8))
      const y = Math.min(16 + state.placed * 30, Math.max(8, sh - h - 8))
      const win = { id: state.nextId, home: a.id, stack, idx: stack.length - 1, min: false, max: false, z, x, y, w, h }
      return { ...state, nextId: state.nextId + 1, zTop: z, placed: (state.placed + 1) % 6, wins: [...state.wins, win] }
    }
    case 'front': {
      const z = state.zTop + 1
      return { ...patch(state, a.id, () => ({ min: false, z })), zTop: z }
    }
    case 'toggleTask': {
      const win = state.wins.find((w) => w.id === a.id)
      if (!win) return state
      if (win.min || activeOf(state.wins) !== win.id) {
        const z = state.zTop + 1
        return { ...patch(state, a.id, () => ({ min: false, z })), zTop: z }
      }
      return patch(state, a.id, () => ({ min: true }))
    }
    case 'minimize':
      return patch(state, a.id, () => ({ min: true }))
    case 'minimizeAll':
      return { ...state, wins: state.wins.map((w) => ({ ...w, min: true })) }
    case 'maximize':
      return patch(state, a.id, (w) => ({ max: !w.max }))
    case 'close':
      return { ...state, wins: state.wins.filter((w) => w.id !== a.id) }
    case 'move':
      return patch(state, a.id, () => ({ x: a.x, y: a.y }))
    case 'navigate':
      return navigate(state, a.id, a.nodeId)
    case 'back':
      return patch(state, a.id, (w) => ({ idx: Math.max(0, w.idx - 1) }))
    case 'forward':
      return patch(state, a.id, (w) => ({ idx: Math.min(w.stack.length - 1, w.idx + 1) }))
    case 'up': {
      const win = state.wins.find((w) => w.id === a.id)
      const parent = win && byId[win.stack[win.idx]].parent
      return parent ? navigate(state, a.id, parent.id) : state
    }
    case 'closeAll':
      return { ...state, wins: [] }
    case 'closeActive': {
      const id = activeOf(state.wins)
      return id ? { ...state, wins: state.wins.filter((w) => w.id !== id) } : state
    }
    default:
      return state
  }
}

export function useWindows() {
  const [state, dispatch] = useReducer(reducer, initial)
  return { wins: state.wins, activeId: activeOf(state.wins), dispatch }
}
