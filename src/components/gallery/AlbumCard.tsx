import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { GalleryAlbum, GalleryCategory } from '@/types/gallery'

type AlbumCardProps = {
  album: GalleryAlbum
  category?: GalleryCategory | null
  imageCount: number
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('pt-BR')
}

export function AlbumCard({ album, category, imageCount }: AlbumCardProps) {
  return (
    <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 8 }} whileHover={{ y: -2 }}>
      <Card className="grid gap-3" variant="dashboard">
        <img
          alt={album.titulo}
          className="h-48 w-full rounded-[var(--radius-md)] border border-[var(--border)] object-cover"
          loading="lazy"
          src={album.imagem_capa}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 text-caption text-[var(--muted)]">
          <Badge>{category?.nome ?? 'Sem categoria'}</Badge>
          <span>{formatDate(album.data)}</span>
        </div>

        <h3 className="text-subheading text-[var(--text-strong)]">{album.titulo}</h3>
        <p className="text-sm text-[var(--muted)]">{album.descricao}</p>

        <div className="flex items-center justify-between gap-2 text-sm text-[var(--muted)]">
          <span>{imageCount} imagens</span>
          <Link to={`/galeria/${album.id}`}>
            <Button size="sm" variant="outline">
              Visualizar album
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  )
}
