import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/mockData';

export function TestimonialsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
          Trusted Across India
        </p>
        <h2 className="font-serif text-3xl font-bold text-ink mt-1.5">
          Loved by Traditional Kitchens
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-sage-medium/80 p-6 shadow-card flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-sage-muted" />
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-sage-light">
              <p className="text-sm font-semibold text-ink">{item.name}</p>
              <p className="text-xs text-ink-subtle">
                {item.location} • {item.product}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
