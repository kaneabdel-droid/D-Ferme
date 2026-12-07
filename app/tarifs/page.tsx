import Link from 'next/link'
import { ArrowLeft, CheckCircle2, HardDrive, Download, Apple, Smartphone } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import { getDictionary, getLocale } from '@/dictionaries'
import { FORFAITS_ELEVAGE } from '@/lib/abonnements/tiers'

import TarifsCards from './TarifsCards'

export const metadata = {
  title: 'Tarifs & Forfaits — D-ÉLEVAGE',
  description: 'Des forfaits d’abonnement simples et transparents pour exploitations d’élevage avicole, bovin, ovin et porcin.',
}

export default async function TarifsDelevagePage() {
  const locale = await getLocale()
  const dict = await getDictionary(locale)

  return (
    <div className="bg-background min-h-screen font-sans text-foreground">
      <main>
        <section className="py-16 lg:py-20 bg-gradient-to-br from-surface to-background relative border-b border-surface-border">
          <div className="absolute top-4 right-4">
            <LanguageSelector currentLang={locale} />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
            <Link href="/" className="text-sm font-medium text-foreground-muted hover:text-primary flex items-center justify-center gap-2 mb-6">
              <ArrowLeft className="w-4 h-4" /> Retour à l&apos;accueil
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold font-heading tracking-tight mb-6">
              Tarifs <span className="text-primary">D-ÉLEVAGE</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground-muted leading-relaxed">
              Des forfaits transparents adaptés à la taille et aux ambitions de votre ferme. Essai gratuit de 14 jours, sans engagement.
            </p>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <TarifsCards />
          </div>
        </section>

        {/* Option Local — 100 % Hors-ligne */}
        <section id="local" className="py-16 bg-surface border-t border-surface-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase text-primary">
                <HardDrive className="w-3.5 h-3.5" /> Option Local · 100 % Hors-ligne
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading">D-FERME Local — Installez sur PC, Mac &amp; Mobile</h2>
              <p className="text-foreground-muted">
                Pilotez votre ferme et votre élevage même en zone rurale sans Internet : bandes, cheptel, aliments, récoltes &amp; trésorerie avec essai gratuit 7 jours inclus.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a href="/downloads/D-FERME-Local-Setup.exe" download className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow hover:opacity-90">
                  <Download className="w-4 h-4" /> Installer sur Windows (.exe)
                </a>
                <a href="/downloads/D-FERME-Local-Installer-Mac.command" download className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-background px-5 py-2.5 text-sm font-bold text-foreground hover:border-primary">
                  <Apple className="w-4 h-4" /> Installer sur Mac (.command)
                </a>
                <a href="/downloads/D-FERME-Local-Installer-Linux.sh" download className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-background px-4 py-2.5 text-sm font-bold text-foreground hover:border-primary">
                  Linux (.sh)
                </a>
                <a href="/local-app/index.html" className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary/20">
                  <Smartphone className="w-4 h-4" /> Ouvrir / Installer sur Mobile
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { id: 'standard', name: 'Standard Local', sub: 'Bandes, stocks aliments/médicaments, mortalités & ponte · 3 utilisateurs', unlimited: '200 000 F', tranche: '2 × 100 000 F', annual: '50 000 F/an', monthly: '5 000 F/mois' },
                { id: 'medium', name: 'Médium Local', sub: 'Bâtiments, enclos, généalogie, équipements & budgets · 5 utilisateurs', unlimited: '350 000 F', tranche: '2 × 175 000 F', annual: '80 000 F/an', monthly: '7 500 F/mois', popular: true },
                { id: 'premium', name: 'Prémium Agro-Pastoral Local', sub: 'Élevage + Volet végétal + Comptabilité SYSCOHADA · 7 utilisateurs', unlimited: '500 000 F', tranche: '2 × 250 000 F', annual: '140 000 F/an', monthly: '12 500 F/mois' },
              ].map((p) => (
                <div key={p.id} className={`rounded-2xl border bg-background p-6 flex flex-col justify-between space-y-5 shadow-sm ${p.popular ? 'border-primary ring-1 ring-primary/20' : 'border-surface-border'}`}>
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold font-heading">{p.name}</h3>
                    <p className="text-xs text-foreground-muted">{p.sub}</p>
                    <div className="rounded-xl bg-primary/5 border border-primary/20 p-4 space-y-1">
                      <p className="text-[11px] uppercase font-bold text-primary">Licence illimitée (à vie)</p>
                      <p className="text-3xl font-black text-foreground">{p.unlimited}</p>
                      <p className="text-xs text-foreground-muted">ou {p.tranche}</p>
                    </div>
                    <div className="text-xs space-y-1.5 pt-1 text-foreground-muted">
                      <p className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" /> Abonnement annuel : <strong className="text-foreground">{p.annual}</strong></p>
                      <p className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" /> Option mensuelle : <strong className="text-foreground">{p.monthly}</strong></p>
                      <p className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" /> Essai gratuit 7 jours inclus</p>
                    </div>
                  </div>
                  <Link href={`/checkout-local?plan=${p.id}`} className="w-full text-center rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:opacity-90">
                    Commander {p.name.replace(' Local', '')}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-surface-border text-center text-sm text-foreground-muted">
          &copy; {new Date().getFullYear()} D-ÉLEVAGE — Demba Solution. Tous droits réservés.
        </footer>
      </main>
    </div>
  )
}
