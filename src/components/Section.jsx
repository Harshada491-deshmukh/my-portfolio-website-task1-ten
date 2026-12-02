export default function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 ${className}`}>
      {children}
    </section>
  )
}
