export function Lockup({ href, name }: { href: string; name: string }) {
  return (
    <a className="lockup" href={href}>
      <picture>
        <source srcSet="/images/logo-white.png" media="(prefers-color-scheme: dark)" />
        <img src="/images/logo.png" alt="" width={32} height={32} />
      </picture>
      <span>{name}</span>
    </a>
  );
}
