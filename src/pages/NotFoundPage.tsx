import { Link } from 'react-router'
import { PageHeader } from '../components/ui'

export default function NotFoundPage() {
  return <><PageHeader title="Halaman tidak ditemukan" subtitle="Alamat yang Anda buka tidak ada." /><Link to="/" className="text-indigo-600 underline">Kembali ke Dashboard</Link></>
}
