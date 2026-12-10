import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <p className="text-sm font-medium text-brand">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-muted-foreground">Alamat yang Anda tuju tidak ada atau sudah dipindahkan.</p>
        <Button className="mt-6" render={<Link to="/" />} nativeButton={false}>Kembali ke beranda</Button>
      </div>
    </main>
  )
}
