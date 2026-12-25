export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  dark = false,
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  align?: 'center' | 'left'
  dark?: boolean
}) {
  return (
    <div data-reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`eyebrow ${dark ? 'text-brand' : ''}`}>{eyebrow}</p>}
      <h2
        className={`mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl ${dark ? 'text-white' : 'text-forest'}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-white/70' : 'text-forest/70'}`}>
          {lead}
        </p>
      )}
    </div>
  )
}
