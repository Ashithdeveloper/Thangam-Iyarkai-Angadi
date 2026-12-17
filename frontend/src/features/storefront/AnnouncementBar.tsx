'use client';

import { ShieldCheck, Truck, MapPin } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function AnnouncementBar() {
  const { settings } = useStore();
  const segments = settings.announcementText.split('|').map((s) => s.trim());

  const icons = [Truck, MapPin, ShieldCheck];

  return (
    <div className="bg-forest text-white text-xs py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
        {segments.map((segment, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div key={segment} className="flex items-center gap-2">
              {index > 0 && (
                <span className="hidden sm:inline text-white/35 mr-3">|</span>
              )}
              <Icon className="h-3.5 w-3.5 text-mint shrink-0" />
              <span className="font-medium tracking-wide">{segment}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
