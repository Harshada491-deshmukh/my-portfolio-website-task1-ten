export default function SectionHeading({ title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-slate-400">{description}</p>}
    </div>
  )
}
