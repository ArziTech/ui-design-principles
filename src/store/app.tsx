import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { toast } from 'sonner'
import { activity, notifications, projects as seedProjects, tasks as seedTasks, type Notif, type Priority, type Project, type Status, type Task } from '@/data/mock'

export interface Settings { name: string; email: string; notifyApp: boolean; notifyEmail: boolean; notifyDigest: boolean }
interface State { projects: Project[]; tasks: Task[]; notifs: Notif[]; settings: Settings; seq: number }

const KEY = 'rangka-v1'
const defaults: Settings = { name: 'Aulia Rahma', email: 'aulia@rangka.id', notifyApp: true, notifyEmail: true, notifyDigest: false }
const seed = (): State => ({ projects: seedProjects.map(p => ({ ...p })), tasks: seedTasks.map(t => ({ ...t })), notifs: notifications.map(n => ({ ...n })), settings: { ...defaults }, seq: 1000 })
const load = (): State => {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw) as State } catch { /* ignore corrupt storage */ }
  return seed()
}

export type TaskInput = Pick<Task, 'title' | 'project' | 'assignee' | 'priority' | 'due'>
export type ProjectInput = Pick<Project, 'name' | 'summary' | 'due' | 'owner'>

type Action =
  | { t: 'task/add'; task: TaskInput }
  | { t: 'task/status'; id: number; status: Status }
  | { t: 'task/place'; id: number; status: Status; beforeId: number | null }
  | { t: 'task/delete'; id: number }
  | { t: 'task/restore'; task: Task; index: number }
  | { t: 'project/add'; project: ProjectInput }
  | { t: 'project/delete'; id: string }
  | { t: 'project/restore'; project: Project; index: number; tasks: Task[] }
  | { t: 'notif/read'; id: number }
  | { t: 'notif/readAll' }
  | { t: 'notif/clear' }
  | { t: 'settings'; patch: Partial<Settings> }
  | { t: 'reset' }

function reducer(s: State, a: Action): State {
  switch (a.t) {
    case 'task/add': return { ...s, seq: s.seq + 1, tasks: [{ ...a.task, id: s.seq, status: 'todo' }, ...s.tasks] }
    case 'task/status': return { ...s, tasks: s.tasks.map(x => (x.id === a.id ? { ...x, status: a.status } : x)) }
    case 'task/place': {
      const task = s.tasks.find(x => x.id === a.id)
      if (!task) return s
      const rest = s.tasks.filter(x => x.id !== a.id)
      const at = a.beforeId == null ? -1 : rest.findIndex(x => x.id === a.beforeId)
      const i = at < 0 ? rest.length : at
      return { ...s, tasks: [...rest.slice(0, i), { ...task, status: a.status }, ...rest.slice(i)] }
    }
    case 'task/delete': return { ...s, tasks: s.tasks.filter(x => x.id !== a.id) }
    case 'task/restore': return s.tasks.some(x => x.id === a.task.id) ? s : { ...s, tasks: [...s.tasks.slice(0, a.index), a.task, ...s.tasks.slice(a.index)] }
    case 'project/add': return { ...s, seq: s.seq + 1, projects: [{ ...a.project, id: `p${s.seq}`, state: 'Direncanakan', progress: 0, members: [a.project.owner] }, ...s.projects] }
    case 'project/delete': return { ...s, projects: s.projects.filter(p => p.id !== a.id), tasks: s.tasks.filter(x => x.project !== a.id) }
    case 'project/restore': return s.projects.some(p => p.id === a.project.id) ? s : { ...s, projects: [...s.projects.slice(0, a.index), a.project, ...s.projects.slice(a.index)], tasks: [...s.tasks, ...a.tasks] }
    case 'notif/read': return { ...s, notifs: s.notifs.map(n => (n.id === a.id ? { ...n, read: true } : n)) }
    case 'notif/readAll': return { ...s, notifs: s.notifs.map(n => ({ ...n, read: true })) }
    case 'notif/clear': return { ...s, notifs: [] }
    case 'settings': return { ...s, settings: { ...s.settings, ...a.patch } }
    case 'reset': return seed()
  }
}

function makeActions(d: (a: Action) => void, s: State) {
  return {
    addTask: (task: TaskInput) => { d({ t: 'task/add', task }); toast.success('Tugas ditambahkan') },
    setStatus: (id: number, status: Status) => d({ t: 'task/status', id, status }),
    toggleTask: (id: number) => { const x = s.tasks.find(t => t.id === id); if (x) d({ t: 'task/status', id, status: x.status === 'done' ? 'todo' : 'done' }) },
    placeTask: (id: number, status: Status, beforeId: number | null) => d({ t: 'task/place', id, status, beforeId }),
    deleteTask: (id: number) => {
      const index = s.tasks.findIndex(x => x.id === id), task = s.tasks[index]
      d({ t: 'task/delete', id })
      if (task) toast('Tugas dihapus', { description: task.title, duration: 6000, action: { label: 'Urungkan', onClick: () => d({ t: 'task/restore', task, index }) } })
    },
    addProject: (project: ProjectInput) => { d({ t: 'project/add', project }); toast.success('Proyek dibuat') },
    deleteProject: (id: string) => {
      const index = s.projects.findIndex(p => p.id === id), project = s.projects[index]
      const tasks = s.tasks.filter(x => x.project === id)
      d({ t: 'project/delete', id })
      if (project) toast('Proyek dihapus', { description: project.name, duration: 6000, action: { label: 'Urungkan', onClick: () => d({ t: 'project/restore', project, index, tasks }) } })
    },
    readNotif: (id: number) => d({ t: 'notif/read', id }),
    readAllNotifs: () => d({ t: 'notif/readAll' }),
    clearNotifs: () => d({ t: 'notif/clear' }),
    updateSettings: (patch: Partial<Settings>) => d({ t: 'settings', patch }),
    resetData: () => { d({ t: 'reset' }); toast.success('Data contoh dikembalikan') },
  }
}

interface Ctx extends State { activity: typeof activity; actions: ReturnType<typeof makeActions> }
const AppContext = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  const value = useMemo<Ctx>(() => ({ ...state, activity, actions: makeActions(dispatch, state) }), [state])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const c = useContext(AppContext)
  if (!c) throw new Error('useApp harus di dalam AppProvider')
  return c
}

export type { Priority }
