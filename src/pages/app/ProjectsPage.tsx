import { useMemo, useState } from 'react'
import { ArrowUpDown, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { members, memberName, type Project } from '@/data/mock'
import { useFlip } from '@/hooks/useFlip'
import { useApp } from '@/store/app'
import { MemberAvatar, PageHeader, StateBadge, fmtDate } from '@/components/app/shared'

type Key = 'name' | 'progress' | 'due'

function NewProject({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="sm:max-w-md">{open && <ProjectForm onDone={() => onOpenChange(false)} />}</DialogContent></Dialog>
}
function ProjectForm({ onDone }: { onDone: () => void }) {
  const { actions } = useApp()
  const [name, setName] = useState('')
  const [summary, setSummary] = useState('')
  const [due, setDue] = useState('')
  const [owner, setOwner] = useState('aulia')
  const [tried, setTried] = useState(false)
  return (
    <form className="grid gap-4" onSubmit={e => { e.preventDefault(); setTried(true); if (!name.trim()) return; actions.addProject({ name: name.trim(), summary: summary.trim() || 'Belum ada deskripsi.', due: due || '2027-01-31', owner }); onDone() }}>
      <DialogHeader><DialogTitle>Proyek baru</DialogTitle><DialogDescription>Proyek baru dimulai di status Direncanakan.</DialogDescription></DialogHeader>
      <div className="grid gap-2"><Label htmlFor="pn">Nama proyek</Label><Input id="pn" autoFocus value={name} onChange={e => setName(e.target.value)} aria-invalid={tried && !name.trim()} />{tried && !name.trim() && <p className="text-xs text-destructive">Nama wajib diisi.</p>}</div>
      <div className="grid gap-2"><Label htmlFor="ps">Deskripsi</Label><Textarea id="ps" value={summary} onChange={e => setSummary(e.target.value)} /></div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2"><Label htmlFor="pd">Tenggat</Label><Input id="pd" type="date" value={due} onChange={e => setDue(e.target.value)} /></div>
        <div className="grid gap-2"><Label>Pemilik</Label>
          <Select value={owner} onValueChange={v => setOwner(String(v))}><SelectTrigger className="w-full"><SelectValue>{memberName(owner)}</SelectValue></SelectTrigger><SelectContent>{members.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}</SelectContent></Select>
        </div>
      </div>
      <DialogFooter><Button type="button" variant="ghost" onClick={onDone}>Batal</Button><Button type="submit">Buat proyek</Button></DialogFooter>
    </form>
  )
}

export default function ProjectsPage() {
  const { projects, actions } = useApp()
  const [tab, setTab] = useState('semua')
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: 'due', dir: 1 })
  const [creating, setCreating] = useState(false)
  const rows = useMemo(() => {
    const list = projects.filter(p => tab === 'semua' || (tab === 'berisiko' ? p.state === 'Berisiko' : p.state !== 'Selesai' && p.state !== 'Berisiko'))
    return [...list].sort((a: Project, b: Project) => (a[sort.key] > b[sort.key] ? 1 : -1) * sort.dir)
  }, [projects, tab, sort])
  const flip = useFlip(rows.map(r => r.id).join())
  const th = (label: string, key: Key) => (
    <TableHead><Button variant="ghost" size="sm" className="-ml-3 text-muted-foreground" onClick={() => setSort(s => ({ key, dir: s.key === key ? (-s.dir as 1 | -1) : 1 }))}>{label}<ArrowUpDown /></Button></TableHead>
  )
  return (
    <>
      <PageHeader title="Proyek" description={`${projects.length} proyek di ruang kerja ini`}><Button onClick={() => setCreating(true)}><Plus />Proyek baru</Button></PageHeader>
      <Card className="gap-4 p-4">
        <Tabs value={tab} onValueChange={v => setTab(String(v))}><TabsList><TabsTrigger value="semua">Semua</TabsTrigger><TabsTrigger value="berjalan">Berjalan</TabsTrigger><TabsTrigger value="berisiko">Berisiko</TabsTrigger></TabsList></Tabs>
        <Table>
          <TableHeader><TableRow>{th('Proyek', 'name')}<TableHead>Status</TableHead>{th('Progres', 'progress')}<TableHead>Tim</TableHead>{th('Tenggat', 'due')}<TableHead className="w-12"><span className="sr-only">Aksi</span></TableHead></TableRow></TableHeader>
          <TableBody>
            {rows.map(p => (
              <TableRow key={p.id} ref={flip(p.id)}>
                <TableCell className="max-w-xs"><p className="truncate font-medium">{p.name}</p><p className="truncate text-xs text-muted-foreground">{p.summary}</p></TableCell>
                <TableCell><StateBadge state={p.state} /></TableCell>
                <TableCell className="w-44"><div className="flex items-center gap-3"><Progress value={p.progress} className="flex-1" /><span className="w-9 text-right text-xs tabular-nums text-muted-foreground">{p.progress}%</span></div></TableCell>
                <TableCell><div className="flex -space-x-1.5">{p.members.slice(0, 4).map(m => <MemberAvatar key={m} id={m} className="ring-2 ring-card" />)}</div></TableCell>
                <TableCell className="tabular-nums">{fmtDate(p.due)}</TableCell>
                <TableCell><Button variant="ghost" size="icon-sm" aria-label={`Hapus ${p.name}`} className="text-muted-foreground hover:text-destructive" onClick={() => actions.deleteProject(p.id)}><Trash2 /></Button></TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && <TableRow><TableCell colSpan={6} className="py-10 text-center text-muted-foreground">Tidak ada proyek.</TableCell></TableRow>}
          </TableBody>
        </Table>
      </Card>
      <NewProject open={creating} onOpenChange={setCreating} />
    </>
  )
}
