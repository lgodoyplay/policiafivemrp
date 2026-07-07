import { motion } from 'framer-motion'

type GalleryHeroProps = {
  title: string
  description: string
  image: string
}

export function GalleryHero({ title, description, image }: GalleryHeroProps) {
  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]"
      initial={{ opacity: 0, y: 10 }}
    >
      <img alt={title} className="h-64 w-full object-cover md:h-80" src={image} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <h1 className="text-2xl font-semibold text-white md:text-3xl">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-100 md:text-base">{description}</p>
      </div>
    </motion.section>
  )
}
