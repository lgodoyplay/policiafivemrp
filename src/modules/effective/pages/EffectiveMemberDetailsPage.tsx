import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { AdminPageHeader, AdminSection } from '@/components/admin'
import { EvaluationCard, HistoryTimeline, MemberProfile, PromotionModal, RecognitionCard, WarningCard } from '@/components/effective'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Button } from '@/components/ui/button'
import { FUTURE_ROUTES } from '@/constants/routes'
import {
  useDepartments,
  useEffectiveEvaluations,
  useEffectiveHistory,
  useEffectiveMember,
  useEffectiveMemberDocuments,
  useEffectivePromotions,
  useEffectiveRecognitions,
  useEffectiveStructure,
  useEffectiveWarnings,
} from '@/modules/effective/hooks/useEffectiveData'
import { applyAdminSeo } from '@/utils/adminSeo'

export function EffectiveMemberDetailsPage() {
  const { id = '' } = useParams()
  const [promotionOpen, setPromotionOpen] = useState(false)
  const { data: member, isLoading, isError, refetch } = useEffectiveMember(id)
  const { data: structure } = useEffectiveStructure()
  const { data: departments = [] } = useDepartments()
  const { data: evaluations = [] } = useEffectiveEvaluations(id)
  const { data: warnings = [] } = useEffectiveWarnings(id)
  const { data: recognitions = [] } = useEffectiveRecognitions(id)
  const { data: history = [] } = useEffectiveHistory(id)
  const { data: promotions = [] } = useEffectivePromotions(id)
  const { data: documents = [] } = useEffectiveMemberDocuments(id)

  useEffect(() => {
    applyAdminSeo('Perfil funcional | Sistema Inteligente Policial')
  }, [])

  const latestPromotion = promotions[0] ?? null
  const previousRank = useMemo(() => structure?.ranks.find((item) => item.id === latestPromotion?.cargoAnteriorId) ?? null, [latestPromotion?.cargoAnteriorId, structure?.ranks])
  const nextRank = useMemo(() => structure?.ranks.find((item) => item.id === latestPromotion?.novoCargoId) ?? null, [latestPromotion?.novoCargoId, structure?.ranks])

  if (isLoading) return null
  if (isError || !member || !structure) {
    return <ErrorState message="Nao foi possivel carregar o perfil funcional." onRetry={refetch} />
  }

  const rank = structure.ranks.find((item) => item.id === member.rankId) ?? null
  const department = departments.find((item) => item.id === member.departmentId) ?? null
  const unit = structure.units.find((item) => item.id === member.unitId) ?? null

  return (
    <div className="grid gap-6">
      <AdminPageHeader
        acoes={
          <div className="flex flex-wrap gap-2">
            <Link to={FUTURE_ROUTES.adminEffective}><Button variant="outline">Voltar</Button></Link>
            <Button variant="secondary" onClick={() => setPromotionOpen(true)}>Ver promocao</Button>
          </div>
        }
        descricao="Perfil completo do integrante com historico, avaliacoes, advertencias e reconhecimentos."
        titulo="Perfil funcional"
      />

      <MemberProfile department={department} member={member} rank={rank} unit={unit} />

      <div className="grid gap-4 xl:grid-cols-2">
        <AdminSection descricao="Historico de alteracoes, promocoes e eventos do integrante." titulo="Historico completo">
          {history.length === 0 ? <EmptyState description="Nenhum historico registrado." title="Historico vazio" /> : <HistoryTimeline entries={history} />}
        </AdminSection>

        <AdminSection descricao="Documentos preparados para futura integracao com Supabase Storage." titulo="Documentos do integrante">
          {documents.length === 0 ? (
            <EmptyState description="Nenhum documento vinculado." title="Sem documentos" />
          ) : (
            <div className="grid gap-3 text-sm text-[var(--muted)]">
              {documents.map((document) => (
                <div key={document.id} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-3">
                  <p className="font-medium text-[var(--text-strong)]">{document.nome}</p>
                  <p>{document.tipo}</p>
                </div>
              ))}
            </div>
          )}
        </AdminSection>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <AdminSection descricao="Avaliacoes aplicadas ao integrante." titulo="Avaliacoes">
          <div className="grid gap-3">{evaluations.map((item) => <EvaluationCard key={item.id} evaluation={item} />)}</div>
        </AdminSection>
        <AdminSection descricao="Advertencias e registros disciplinares." titulo="Advertencias">
          <div className="grid gap-3">{warnings.map((item) => <WarningCard key={item.id} warning={item} />)}</div>
        </AdminSection>
        <AdminSection descricao="Reconhecimentos, elogios e destaques." titulo="Reconhecimentos">
          <div className="grid gap-3">{recognitions.map((item) => <RecognitionCard key={item.id} recognition={item} />)}</div>
        </AdminSection>
      </div>

      <PromotionModal isOpen={promotionOpen} nextRank={nextRank} onClose={() => setPromotionOpen(false)} previousRank={previousRank} promotion={latestPromotion} />
    </div>
  )
}
