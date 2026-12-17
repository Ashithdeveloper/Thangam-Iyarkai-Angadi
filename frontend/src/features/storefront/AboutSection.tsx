import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sprout } from 'lucide-react';

const PILLARS = [
  'Direct partnerships with 40+ traditional farm collectives in Tamil Nadu & Kerala',
  'Small-batch solar drying & wood-fired iron pan jaggery crafting',
  'Zero synthetic preservatives, bleaching agents, or refined sugar',
];

export function AboutSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="rounded-3xl bg-gradient-to-br from-sage-light via-white to-mint-soft border border-sage-medium p-6 sm:p-10 lg:p-12 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1 text-xs font-semibold text-forest">
            <Sprout className="h-3.5 w-3.5" />
            <span>Rooted in Indian Tradition</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight">
            Pure Harvests, Honest Processing, Delivered Fresh.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            At NatureCart, we preserve timeless Indian pantry staples — from Udangudi
            Karupatti and Erode Nattu Sarkarai to cold-ground Sukku and heirloom
            turmeric. Every jar and pouch is traceable to the harvest batch.
          </p>

          <ul className="space-y-2.5 pt-1">
            {PILLARS.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-600 text-white px-6 py-3 text-sm font-semibold transition-colors"
            >
              Read Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden border border-sage-medium shadow-soft aspect-[4/3]">
            <img
              src="/images/karupatti.jpg"
              alt="Traditional Udangudi Karupatti"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-sage-medium shadow-soft aspect-[4/3] mt-6">
            <img
              src="/images/wild-honey.jpg"
              alt="Raw Western Ghats Wild Honey"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
