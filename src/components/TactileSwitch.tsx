interface TactileSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel?: string;
}

/**
 * Custom Tactile Instrument Toggle Switch.
 * Replaces native browser checkboxes to preserve cohesive standalone App materiality.
 */
export function TactileSwitch({ checked, onChange, ariaLabel }: TactileSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-[26px] w-[46px] shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        backgroundColor: checked ? 'var(--accent)' : 'var(--surface-recessed)',
        border: `1px solid ${checked ? 'var(--accent-line)' : 'var(--line-strong)'}`,
        boxShadow: checked
          ? 'inset 0 1px 1px rgba(255, 252, 244, 0.25)'
          : 'inset 0 1.5px 3px rgba(0, 0, 0, 0.36)',
      }}
    >
      <span
        className="pointer-events-none block h-[18px] w-[18px] rounded-full transition-transform duration-200"
        style={{
          transform: checked ? 'translateX(20px)' : 'translateX(0px)',
          backgroundColor: checked ? 'var(--btn-ink)' : 'var(--ink-secondary)',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.38)',
        }}
      />
    </button>
  );
}
