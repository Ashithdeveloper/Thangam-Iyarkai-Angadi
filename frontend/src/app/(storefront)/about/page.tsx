import { AboutSection } from '@/features/storefront/AboutSection';
import { TrustHighlights } from '@/features/storefront/TrustHighlights';

export default function AboutPage() {
  return (
    // This is for about page 
    <div>
      <section className="bg-gradient-to-b from-sage-light to-cream py-14 border-b border-sage-medium/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
            Our Heritage &amp; Sourcing
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest">
            Bringing Pure Indian Farm Wisdom Back to Everyday Kitchens
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            NatureCart partners directly with palmyra tappers in Udangudi, turmeric
            cultivators in Erode, and tribal honey gatherers in the Western Ghats.
          </p>
        </div>
      </section>
      <TrustHighlights />
      <AboutSection />
    </div>
  );
}
