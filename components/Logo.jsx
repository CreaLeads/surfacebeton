// Logo SurfaceBéton : coupe d'un sol en 3 couches (support béton, primaire, résine) + nom.
export function LogoMark({ size = 36, variant = 'dark' }) {
  const frame = variant === 'light' ? '#FFFFFF' : '#0E1726';
  const concrete = variant === 'light' ? '#94A3B8' : '#64748B';
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="shrink-0">
      <rect x="0" y="0" width="40" height="40" rx="7" fill={frame} />
      {/* support béton */}
      <rect x="7" y="23" width="26" height="10" rx="1.5" fill={concrete} />
      {/* primaire */}
      <rect x="7" y="19.5" width="26" height="2" rx="1" fill={variant === 'light' ? '#0E1726' : '#FFFFFF'} opacity="0.9" />
      {/* résine */}
      <rect x="7" y="11" width="26" height="6.5" rx="1.5" fill="#E4570F" />
      {/* reflet de la résine */}
      <rect x="10" y="13.2" width="9" height="1.4" rx="0.7" fill="#FFFFFF" opacity="0.55" />
    </svg>
  );
}

export default function Logo({ className = '', variant = 'dark', baseline = true }) {
  const text = variant === 'light' ? 'text-white' : 'text-ink';
  const sub = variant === 'light' ? 'text-white/55' : 'text-muted';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark variant={variant} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold text-[19px] tracking-[-0.01em] uppercase ${text}`}>
          Surface<span className="text-accent">Béton</span>
        </span>
        {baseline && (
          <span className={`text-[9.5px] font-semibold uppercase tracking-[0.22em] mt-1.5 ${sub}`}>
            Résine · Étanchéité · IDF
          </span>
        )}
      </span>
    </span>
  );
}
