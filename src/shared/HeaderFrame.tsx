import type { KeyboardEventHandler, ReactNode, Ref } from 'react';
import './HeaderFrame.css';

/** One structural header for the hub and standalone games. Each site supplies its own controls. */
export function HeaderFrame({ label, brand, center, actions, className = '', navClassName = '', navLabel = 'Game navigation', navRef, headerRef, onKeyDown }: {
  label: string; brand: ReactNode; center?: ReactNode; actions: ReactNode; className?: string;
  navClassName?: string; navLabel?: string; navRef?: Ref<HTMLElement>; headerRef?: Ref<HTMLElement>;
  onKeyDown?: KeyboardEventHandler<HTMLElement>;
}) {
  return <header ref={headerRef} className={`shared-header ${className}`} aria-label={label} onKeyDown={onKeyDown}>
    <div className="shared-header-brand">{brand}</div>
    {center && <div className="shared-header-center">{center}</div>}
    <nav ref={navRef} className={`shared-header-actions ${navClassName}`} aria-label={navLabel}>{actions}</nav>
  </header>;
}
