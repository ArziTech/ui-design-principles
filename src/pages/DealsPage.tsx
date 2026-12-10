import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PipelineBoard } from '../components/dashboard/PipelineBoard'
import { DealsTable } from '../components/dashboard/DealsTable'
import { DealForm } from '../components/forms/DealForm'
import { Button, PageHeader, Tabs } from '../components/ui'

export default function DealsPage() {
  const [view, setView] = useState<'Papan' | 'Tabel'>('Papan')
  const [adding, setAdding] = useState(false)
  return (
    <>
      <PageHeader title="Deals" subtitle="Seret kartu antar kolom untuk memindah tahap.">
        <Tabs items={['Papan', 'Tabel']} value={view} onChange={setView} />
        <Button onClick={() => setAdding(true)}><Plus size={16} />Deal baru</Button>
      </PageHeader>
      {view === 'Papan' ? <PipelineBoard /> : <DealsTable pageSize={10} />}
      {adding && <DealForm onClose={() => setAdding(false)} />}
    </>
  )
}
