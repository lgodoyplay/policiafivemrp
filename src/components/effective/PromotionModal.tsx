import { AdminModal } from '@/components/admin'
import type { Promotion, Rank } from '@/types/effective'

type PromotionModalProps = {
  isOpen: boolean
  onClose: () => void
  promotion: Promotion | null
  previousRank?: Rank | null
  nextRank?: Rank | null
}

export function PromotionModal({ isOpen, onClose, promotion, previousRank, nextRank }: PromotionModalProps) {
  if (!promotion) return null

  return (
    <AdminModal description="Historico de promocao preparado para auditoria futura." isOpen={isOpen} title="Promocao registrada" onClose={onClose}>
      <div className="grid gap-2 text-sm text-[var(--muted)]">
        <p><strong className="text-[var(--text-strong)]">Cargo anterior:</strong> {previousRank?.nome ?? '-'}</p>
        <p><strong className="text-[var(--text-strong)]">Novo cargo:</strong> {nextRank?.nome ?? '-'}</p>
        <p><strong className="text-[var(--text-strong)]">Data:</strong> {promotion.data}</p>
        <p><strong className="text-[var(--text-strong)]">Responsavel:</strong> {promotion.responsavel}</p>
        <p><strong className="text-[var(--text-strong)]">Motivo:</strong> {promotion.motivo}</p>
      </div>
    </AdminModal>
  )
}
