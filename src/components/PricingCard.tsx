import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { PricingPackage } from '../data/pricing';

interface PricingCardProps {
  pkg: PricingPackage;
  onSelectPackage: (pkg: PricingPackage) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg, onSelectPackage }) => {
  return (
    <div
      className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full transition-all ${
        pkg.isFeatured
          ? 'bg-gradient-to-b from-[#151526] to-[#10101C] border border-[#8B5CF6]/55 shadow-[0_24px_60px_rgba(139,92,246,0.22)]'
          : 'studio-card studio-card-hover'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-xs font-mono-tech uppercase tracking-wider text-[#06B6D4]">
            {pkg.code}
          </span>
          {pkg.isFeatured && (
            <span className="px-3 py-1 rounded-full text-[11px] font-mono-tech font-semibold bg-[#8B5CF6]/20 border border-[#8B5CF6]/45 text-[#A78BFA]">
              Most Accessible
            </span>
          )}
        </div>

        <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">{pkg.name}</h3>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="font-display text-4xl sm:text-5xl font-bold text-gradient-brand">
            {pkg.price}
          </span>
          <span className="text-xs font-mono-tech text-[#A1A1AA]">{pkg.priceNote}</span>
        </div>

        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          {pkg.description}
        </p>

        <ul className="mt-6 pt-6 border-t border-[rgba(255,255,255,0.1)] space-y-3">
          {pkg.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
              <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-5 border-t border-[rgba(255,255,255,0.1)]">
        <button
          type="button"
          onClick={() => onSelectPackage(pkg)}
          className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            pkg.isFeatured
              ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_12px_30px_rgba(139,92,246,0.35)] hover:brightness-110'
              : 'bg-[#10101C] border border-[rgba(255,255,255,0.18)] hover:border-[#06B6D4]/55 text-[#F8FAFC]'
          }`}
        >
          <span>{pkg.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
