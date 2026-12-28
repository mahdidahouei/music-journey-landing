import { Icon } from './Icon';

type Props = {
  href: string | null;
  children: React.ReactNode;
  variant?: 'filled' | 'outlined' | 'text';
  icon?: string;
  soon?: string;
  className?: string;
};

/** A link styled as a Material button. Without an address it shows "Coming soon" and is not a link. */
export function Button({ href, children, variant = 'filled', icon, soon, className }: Props) {
  const cls = `btn btn-${variant}${className ? ` ${className}` : ''}`;
  if (!href) {
    return (
      <span className={cls} aria-disabled="true">
        {icon && <Icon name={icon} />}
        {children}
        {soon && <span className="btn-soon">({soon})</span>}
      </span>
    );
  }
  const external = /^(https?:|mailto:)/.test(href);
  return (
    <a className={cls} href={href} {...(external && href.startsWith('http') ? { rel: 'noopener' } : {})}>
      {icon && <Icon name={icon} />}
      {children}
    </a>
  );
}
