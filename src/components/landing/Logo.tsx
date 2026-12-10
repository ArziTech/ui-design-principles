import { brand } from '@/lib/brand'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" stroke="currentColor" strokeWidth="2" />
        <path d="M8 1.5v21M1.5 12H22.5" stroke="currentColor" strokeWidth="2" />
      </svg>
      {brand.name}
    </span>
  )
}
