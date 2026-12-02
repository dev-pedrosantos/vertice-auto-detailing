import { business } from '@/config/business'

export function Privacy() {
  return (
    <section id="privacidade" className="bg-graphite py-14">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h2 className="font-display text-2xl text-white">{business.privacy.title}</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted">{business.privacy.summary}</p>
      </div>
    </section>
  )
}
