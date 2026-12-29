import Link from 'next/link';
import { Icon } from './Icon';
import { buttonClass, type ButtonVariant } from './button-class';

type Props = {
  href: string | null;
  children: React.ReactNode;
  variant?: ButtonVariant;
  icon?: string;
  /** Turns the icon over in right-to-left languages (arrows). */
  flipIcon?: boolean;
  large?: boolean;
  soon?: string;
  className?: string;
};

/**
 * A link styled as a Material 3 button. Pages of this site open with client navigation; other
 * addresses are plain links. Without an address it shows "Coming soon" and is not a link.
 */
export function Button({ href, children, variant = 'filled', icon, flipIcon, large, soon, className }: Props) {
  const cls = buttonClass(variant, [large ? 'btn-large' : '', className ?? ''].filter(Boolean).join(' '));
  const content = (
    <>
      {icon && <Icon name={icon} flip={flipIcon} />}
      {children}
    </>
  );
  if (!href) {
    return (
      <span className={cls} aria-disabled="true">
        {content}
        {soon && <span className="btn-soon">({soon})</span>}
      </span>
    );
  }
  if (href.startsWith('/')) {
    return (
      <Link className={cls} href={href}>
        {content}
      </Link>
    );
  }
  return (
    <a className={cls} href={href} {...(href.startsWith('http') ? { rel: 'noopener' } : {})}>
      {content}
    </a>
  );
}
