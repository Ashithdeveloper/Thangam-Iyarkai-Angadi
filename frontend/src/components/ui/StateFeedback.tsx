import React from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, Leaf, Sprout } from 'lucide-react';

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-white border border-sage-medium/70 p-4 shadow-soft animate-pulse"
        >
          <div className="aspect-[4/3] rounded-xl bg-sage-light mb-4" />
          <div className="h-4 w-3/4 bg-sage rounded mb-2" />
          <div className="h-3 w-1/2 bg-sage-light rounded mb-4" />
          <div className="flex items-center justify-between">
            <div className="h-5 w-20 bg-sage rounded" />
            <div className="h-9 w-28 bg-sage rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-3xl bg-white border border-sage-medium/70 p-10 text-center shadow-soft max-w-lg mx-auto">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-forest">
        <Sprout className="h-7 w-7" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-ink-muted leading-relaxed">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-600 transition-colors"
        >
          <Leaf className="h-4 w-4" />
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionHref && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-600 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function StatusBanner({
  tone,
  title,
  message,
}: {
  tone: 'error' | 'success';
  title: string;
  message: string;
}) {
  const isError = tone === 'error';
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-2xl border p-4 ${
        isError
          ? 'border-rose-200 bg-rose-50 text-rose-900'
          : 'border-emerald-200 bg-mint-soft text-forest'
      }`}
    >
      {isError ? (
        <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
      ) : (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-leaf mt-0.5" />
      )}
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs opacity-90 mt-0.5">{message}</p>
      </div>
    </div>
  );
}
