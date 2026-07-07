import { ResponsiveContainer, Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'

import { WidgetCard } from '@/components/admin/WidgetCard'
import type { ChartSeries } from '@/types/dashboard'

type ChartCardProps = {
  series: ChartSeries
}

export function ChartCard({ series }: ChartCardProps) {
  return (
    <WidgetCard description="Preparado para analytics reais via Supabase." title={series.titulo}>
      <div className="h-64 w-full">
        <ResponsiveContainer height="100%" width="100%">
          <AreaChart data={series.pontos}>
            <defs>
              <linearGradient id={series.id} x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor={series.cor} stopOpacity={0.45} />
                <stop offset="95%" stopColor={series.cor} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(148, 163, 184, 0.2)" strokeDasharray="3 3" />
            <XAxis dataKey="label" stroke="var(--muted)" />
            <YAxis stroke="var(--muted)" />
            <Tooltip />
            <Area dataKey="valor" fill={`url(#${series.id})`} stroke={series.cor} strokeWidth={2} type="monotone" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </WidgetCard>
  )
}
