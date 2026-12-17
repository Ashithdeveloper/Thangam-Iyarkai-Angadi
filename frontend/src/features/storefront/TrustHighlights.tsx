import {
  Award,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: '100% Natural',
    subtitle: 'No additives or chemicals',
  },
  {
    icon: Award,
    title: 'Traditional & Authentic',
    subtitle: 'Sourced from trusted farmers',
  },
  {
    icon: Truck,
    title: 'All India Delivery',
    subtitle: 'To your doorstep',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    subtitle: 'UPI, Cards & Razorpay',
  },
  {
    icon: PackageCheck,
    title: 'COD Available',
    subtitle: 'On selected locations',
  },
];

export function TrustHighlights() {
  return (
    <section className="bg-white border-b border-sage-medium/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3 p-2 rounded-2xl hover:bg-sage-light/60 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-mint flex items-center justify-center text-forest shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink leading-tight">
                    {item.title}
                  </p>
                  <p className="text-xs text-ink-muted mt-0.5 truncate">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
