import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { members, memberName, type Priority } from '@/data/mock'
import { useApp } from '@/store/app'

/** Create task dialog. Remounts on open so the form always starts clean. */
export function TaskDialog({ open, onOpenChange, defaultProject }: { open: boolean; onOpenChange: (o: boolean) => void; defaultProject?: string }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">{open && <Form onDone={() => onOpenChange(false)} defaultProject={defaultProject} />}</DialogContent>
    </Dialog>
  )
}

function Form({ onDone, defaultProject }: { onDone: () => void; defaultProject?: string }) {
  const { projects, actions } = useApp()
  const [title, setTitle] = useState('')
  const [project, setProject] = useState(defaultProject ?? projects[0]?.id ?? '')
  const [assignee, setAssignee] = useState('aulia')
  const [priority, setPriority] = useState<Priority>('Sedang')
  const [due, setDue] = useState('')
  const [tried, setTried] = useState(false)
  const bad = !title.trim()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (bad || !project) return
    actions.addTask({ title: title.trim(), project, assignee, priority, due: due || new Date().toISOString().slice(0, 10) })
    onDone()
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <DialogHeader><DialogTitle>Tugas baru</DialogTitle><DialogDescription>Tugas masuk ke kolom Antrean.</DialogDescription></DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="task-title">Judul</Label>
        <Input id="task-title" autoFocus value={title} onChange={e => setTitle(e.target.value)} aria-invalid={tried && bad} placeholder="Mis. Tinjau rancangan onboarding" />
        {tried && bad && <p className="text-xs text-destructive">Judul wajib diisi.</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Proyek</Label>
          <Select value={project} onValueChange={v => setProject(String(v))}>
            <SelectTrigger className="w-full"><SelectValue>{projects.find(p => p.id === project)?.name}</SelectValue></SelectTrigger>
            <SelectContent>{projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Penanggung jawab</Label>
          <Select value={assignee} onValueChange={v => setAssignee(String(v))}>
            <SelectTrigger className="w-full"><SelectValue>{memberName(assignee)}</SelectValue></SelectTrigger>
            <SelectContent>{members.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Prioritas</Label>
          <Select value={priority} onValueChange={v => setPriority(v as Priority)}>
            <SelectTrigger className="w-full"><SelectValue>{priority}</SelectValue></SelectTrigger>
            <SelectContent>{(['Tinggi', 'Sedang', 'Rendah'] as Priority[]).map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="task-due">Tenggat</Label>
          <Input id="task-due" type="date" value={due} onChange={e => setDue(e.target.value)} />
        </div>
      </div>
      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onDone}>Batal</Button>
        <Button type="submit">Simpan tugas</Button>
      </DialogFooter>
    </form>
  )
}
