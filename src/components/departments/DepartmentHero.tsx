import { motion } from 'framer-motion'

type DepartmentHeroProps = {
  title: string
  description: string
  image?: string
}

export function DepartmentHero({ title, description, image }: DepartmentHeroProps) {
  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[var(--radius-lg)]"
      initial={{ opacity: 0, y: 10 }}
    >
      {image ? (
        <img alt={title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" src={image} />
      ) : null}
      <div className="relative z-10 bg-[linear-gradient(105deg,rgba(5,10,18,0.9),rgba(12,28,55,0.75))] px-6 py-12 md:px-8 md:py-14">
        <h1 className="text-hero font-extrabold text-white">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-200 md:text-base">{description}</p>
      </div>
    </motion.section>
  )
}
