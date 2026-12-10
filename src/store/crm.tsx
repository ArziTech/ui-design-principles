import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import {
  contacts as seedContacts, deals as seedDeals, defaultSettings, makeNotifications, meetings as seedMeetings, stageProb, tasks as seedTasks,
  type Contact, type Deal, type Meeting, type Notif, type Settings, type Stage, type Task,
} from '../data/mock'
import { useTheme } from '../hooks/useTheme'
import { Toast } from '../components/ui'

interface State { deals: Deal[]; contacts: Contact[]; tasks: Task[]; notifs: Notif[]; meetings: Meeting[]; settings: Settings; seq: number }

const seed = (): State => ({
  deals: seedDeals.map(d => ({ ...d })), contacts: seedContacts.map(c => ({ ...c })), tasks: seedTasks.map(t => ({ ...t })),
  notifs: makeNotifications(), meetings: seedMeetings.map(m => ({ ...m })), settings: { ...defaultSettings }, seq: 5000,
})

export type DealInput = Omit<Deal, 'id' | 'prob'> & { id?: number }
export type ContactInput = Omit<Contact, 'id'> & { id?: number }
export type TaskInput = Pick<Task, 'title' | 'due' | 'prio'>

type Action =
  | { t: 'deal/move'; id: number; stage: Stage }
  | { t: 'deal/place'; id: number; stage: Stage; beforeId: number | null }
  | { t: 'deal/save'; deal: DealInput }
  | { t: 'deal/delete'; id: number }
  | { t: 'contact/save'; contact: ContactInput }
  | { t: 'contact/delete'; id: number }
  | { t: 'task/add'; task: TaskInput }
  | { t: 'task/toggle'; id: number }
  | { t: 'task/delete'; id: number }
  | { t: 'task/restore'; task: Task; index: number }
  | { t: 'meeting/add'; meeting: Omit<Meeting, 'id'> }
  | { t: 'notif/read'; id: number }
  | { t: 'notif/readAll' }
  | { t: 'notif/clear' }
  | { t: 'settings'; patch: Partial<Settings> }
  | { t: 'reset' }

function push(s: State, type: Notif['type'], text: string, to: string): State {
  if (!s.settings.notifyApp) return s
  return { ...s, seq: s.seq + 1, notifs: [{ id: s.seq, type, text, at: Date.now(), read: false, to }, ...s.notifs].slice(0, 30) }
}

function reducer(s: State, a: Action): State {
  switch (a.t) {
    case 'deal/move': {
      const d = s.deals.find(x => x.id === a.id)
      if (!d || d.stage === a.stage) return s
      const next = { ...s, deals: s.deals.map(x => (x.id === a.id ? { ...x, stage: a.stage, prob: stageProb[a.stage] } : x)) }
      return push(next, 'deal', `${d.company} dipindah ke ${a.stage}`, '/deals')
    }
    case 'deal/place': {
      const d = s.deals.find(x => x.id === a.id)
      if (!d) return s
      const moved = d.stage !== a.stage
      const rest = s.deals.filter(x => x.id !== a.id)
      const at = a.beforeId == null ? -1 : rest.findIndex(x => x.id === a.beforeId)
      const i = at < 0 ? rest.length : at
      const next = { ...s, deals: [...rest.slice(0, i), { ...d, stage: a.stage, prob: moved ? stageProb[a.stage] : d.prob }, ...rest.slice(i)] }
      return moved ? push(next, 'deal', `${d.company} dipindah ke ${a.stage}`, '/deals') : next
    }
    case 'deal/save': {
      const { id, ...rest } = a.deal
      const prev = id ? s.deals.find(x => x.id === id) : undefined
      if (prev) {
        const next = { ...s, deals: s.deals.map(x => (x.id === id ? { ...x, ...rest, prob: stageProb[rest.stage] } : x)) }
        return prev.stage !== rest.stage ? push(next, 'deal', `${rest.company} dipindah ke ${rest.stage}`, '/deals') : next
      }
      const next = { ...s, seq: s.seq + 1, deals: [...s.deals, { ...rest, id: s.seq, prob: stageProb[rest.stage] }] }
      return push(next, 'deal', `Deal baru: ${rest.company} (${rest.stage})`, '/deals')
    }
    case 'deal/delete': return { ...s, deals: s.deals.filter(x => x.id !== a.id) }
    case 'contact/save': {
      const { id, ...rest } = a.contact
      if (id) return { ...s, contacts: s.contacts.map(x => (x.id === id ? { ...x, ...rest } : x)) }
      return push({ ...s, seq: s.seq + 1, contacts: [{ ...rest, id: s.seq }, ...s.contacts] }, 'lead', `Kontak baru: ${rest.name}`, '/kontak')
    }
    case 'contact/delete': return { ...s, contacts: s.contacts.filter(x => x.id !== a.id) }
    case 'task/add': return { ...s, seq: s.seq + 1, tasks: [{ ...a.task, id: s.seq, done: false }, ...s.tasks] }
    case 'task/toggle': {
      const t = s.tasks.find(x => x.id === a.id)
      if (!t) return s
      const next = { ...s, tasks: s.tasks.map(x => (x.id === a.id ? { ...x, done: !x.done } : x)) }
      return t.done ? next : push(next, 'task', `Tugas selesai: ${t.title}`, '/tugas')
    }
    case 'task/delete': return { ...s, tasks: s.tasks.filter(x => x.id !== a.id) }
    case 'task/restore': return s.tasks.some(x => x.id === a.task.id) ? s : { ...s, tasks: [...s.tasks.slice(0, a.index), a.task, ...s.tasks.slice(a.index)] }
    case 'meeting/add': return push({ ...s, seq: s.seq + 1, meetings: [...s.meetings, { ...a.meeting, id: s.seq }] }, 'meeting', `Meeting dijadwalkan: ${a.meeting.title} (${a.meeting.day} ${a.meeting.time})`, '/')
    case 'notif/read': return { ...s, notifs: s.notifs.map(n => (n.id === a.id ? { ...n, read: true } : n)) }
    case 'notif/readAll': return { ...s, notifs: s.notifs.map(n => ({ ...n, read: true })) }
    case 'notif/clear': return { ...s, notifs: [] }
    case 'settings': return { ...s, settings: { ...s.settings, ...a.patch } }
    case 'reset': return seed()
  }
}

const KEY = 'crm-state-v1'
function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...seed(), ...JSON.parse(raw) }
  } catch { /* data rusak: pakai seed */ }
  return seed()
}

interface Ctx extends State {
  dark: boolean; toggleTheme: () => void
  query: string; setQuery: (q: string) => void
  actions: ReturnType<typeof makeActions>
}
type Dispatch = (a: Action) => void
export interface ToastAction { label: string; run: () => void }
type Notify = (m: string, action?: ToastAction) => void

function makeActions(d: Dispatch, say: Notify, tasks: Task[]) {
  return {
    moveDeal: (id: number, stage: Stage) => { d({ t: 'deal/move', id, stage }); say(`Deal dipindah ke ${stage}`) },
    placeDeal: (id: number, stage: Stage, beforeId: number | null, moved: boolean) => { d({ t: 'deal/place', id, stage, beforeId }); if (moved) say(`Deal dipindah ke ${stage}`) },
    saveDeal: (deal: DealInput) => { d({ t: 'deal/save', deal }); say(deal.id ? 'Deal diperbarui' : 'Deal ditambahkan') },
    deleteDeal: (id: number) => { d({ t: 'deal/delete', id }); say('Deal dihapus') },
    saveContact: (contact: ContactInput) => { d({ t: 'contact/save', contact }); say(contact.id ? 'Kontak diperbarui' : 'Kontak ditambahkan') },
    deleteContact: (id: number) => { d({ t: 'contact/delete', id }); say('Kontak dihapus') },
    addTask: (task: TaskInput) => { d({ t: 'task/add', task }); say('Tugas ditambahkan') },
    toggleTask: (id: number) => d({ t: 'task/toggle', id }),
    deleteTask: (id: number) => {
      const index = tasks.findIndex(x => x.id === id), task = tasks[index]
      d({ t: 'task/delete', id })
      say('Tugas dihapus', task && { label: 'Urungkan', run: () => d({ t: 'task/restore', task, index }) })
    },
    addMeeting: (meeting: Omit<Meeting, 'id'>) => { d({ t: 'meeting/add', meeting }); say('Meeting dijadwalkan') },
    readNotif: (id: number) => d({ t: 'notif/read', id }),
    readAllNotifs: () => d({ t: 'notif/readAll' }),
    clearNotifs: () => d({ t: 'notif/clear' }),
    updateSettings: (patch: Partial<Settings>) => d({ t: 'settings', patch }),
    resetData: () => { d({ t: 'reset' }); say('Data contoh dikembalikan') },
    toast: say,
  }
}

const CrmContext = createContext<Ctx | null>(null)

export function CrmProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const { dark, toggle } = useTheme()
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState<{ message: string; action?: ToastAction } | null>(null)

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), toast.action ? 6000 : 2500); return () => clearTimeout(t) }, [toast])

  const say = useCallback<Notify>((message, action) => setToast({ message, action }), [])
  const actions = useMemo(() => makeActions(dispatch, say, state.tasks), [say, state.tasks])
  const value = useMemo<Ctx>(() => ({ ...state, dark, toggleTheme: toggle, query, setQuery, actions }), [state, dark, toggle, query, actions])

  return <CrmContext.Provider value={value}>{children}<Toast message={toast?.message ?? null} action={toast?.action} onAction={() => { toast?.action?.run(); setToast(null) }} /></CrmContext.Provider>
}

export function useCrm() {
  const c = useContext(CrmContext)
  if (!c) throw new Error('useCrm harus di dalam CrmProvider')
  return c
}
