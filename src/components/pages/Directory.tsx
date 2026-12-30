import Link from 'next/link';
import { Icon } from '../ui/Icon';
import { buttonClass } from '../ui/button-class';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { fill } from '@/lib/format';
import { countryName, directory, directoryPaths, instrumentName, type City, type DirectoryReview, type School } from '@/site/directory';
import { links } from '@/site/links';
import { pagePaths } from '@/site/pages';
import styles from './directory.module.css';

type P = { locale: Locale; t: Messages };

const site = 'https://musicjourney.app';

/** Ratings and dates with Latin digits in every language (design-system.md). */
const number1 = (n: number, locale: Locale) => new Intl.NumberFormat(`${locale}-u-nu-latn`, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
const monthYear = (iso: string, locale: Locale) => new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { month: 'long', year: 'numeric' }).format(new Date(iso));

export const schoolTitle = (s: School, t: Messages) => fill(t.directory.metaTitle, { school: s.name, city: s.home.city ?? '' });
export const schoolDescription = (s: School, t: Messages) =>
  (s.description?.trim() || fill(t.directory.metaDescription, { school: s.name, city: s.home.city ?? '' })).slice(0, 300);

function ratingText(s: { rating: School['rating'] }, t: Messages, locale: Locale) {
  const d = t.directory;
  if (!s.rating.avg || !s.rating.count) return d.noReviews;
  return fill(s.rating.count === 1 ? d.ratingOne : d.rating, { avg: number1(s.rating.avg, locale), n: s.rating.count });
}

function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className={styles.stars} role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" fill={i <= Math.round(value)} />
      ))}
    </span>
  );
}

function Crumbs({ locale, t, items }: P & { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label={t.directory.breadcrumb}>
      <ol className={styles.crumbs}>
        {items.map((x, i) => (
          <li key={x.label}>
            {x.href ? <Link href={localePath(locale, x.href)}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}
            {i < items.length - 1 && <Icon name="chevron_right" flip />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function SchoolCard({ s, locale, t }: P & { s: School }) {
  const d = t.directory;
  const names = s.instruments.map((i) => instrumentName(i, locale)).join(', ');
  return (
    <Link className="card" href={localePath(locale, directoryPaths.school(s))}>
      <h3 className="title-l">{s.name}</h3>
      <p className="body-m muted">{[s.home.address_line, s.home.city].filter(Boolean).join(', ')}</p>
      {names && <p className="body-m">{names}</p>}
      <p className={`body-m ${styles.meta}`}>
        {s.rating.avg ? <Stars value={s.rating.avg} label={ratingText(s, t, locale)} /> : null}
        <span>{ratingText(s, t, locale)}</span>
      </p>
      <p className={styles.tags}>
        <span className={s.is_claimed ? styles.tagOn : styles.tag}>{s.is_claimed ? d.onMusicJourney : d.notOnYet}</span>
        {s.accepts_trials && <span className={styles.tag}>{d.trialTag}</span>}
        {s.is_hiring && <span className={styles.tag}>{d.hiringTag}</span>}
      </p>
    </Link>
  );
}

/** /schools/: every city with school pages, grouped by country. */
export function DirectoryIndex({ locale, t }: P) {
  const d = t.directory;
  const countries = [...new Set(directory.cities.map((c) => c.country))];
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1 className="display">{d.indexTitle}</h1>
          <p className="lead">{d.indexLead}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {countries.length === 0 && <p className="body-l muted">{d.indexEmpty}</p>}
          {countries.map((cc) => (
            <div key={cc} className={styles.country}>
              <h2 className="headline-s">{countryName(cc, locale)}</h2>
              <ul className="links">
                {directory.cities
                  .filter((c) => c.country === cc)
                  .map((c) => (
                    <li key={c.citySlug}>
                      <Link className="state" href={localePath(locale, directoryPaths.city(c))}>
                        <span>
                          <span className="title-m">{c.city}</span>{' '}
                          <span className="body-m muted">({c.schools.length === 1 ? d.oneSchool : fill(d.countSchools, { n: c.schools.length })})</span>
                        </span>
                        <Icon name="chevron_right" flip />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/** /schools/<country>/<city>/: the schools of one city. */
export function CityPage({ locale, t, city }: P & { city: City }) {
  const d = t.directory;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: fill(d.cityTitle, { city: city.city }),
    itemListElement: city.schools.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: site + localePath(locale, directoryPaths.school(s)), name: s.name })),
  };
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Crumbs
            locale={locale}
            t={t}
            items={[{ href: pagePaths.directory, label: d.indexTitle }, { href: pagePaths.directory, label: countryName(city.country, locale) }, { label: city.city }]}
          />
          <h1 className="display">{fill(d.cityTitle, { city: city.city })}</h1>
          <p className="lead">{fill(d.cityLead, { city: city.city })}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid three">
          {city.schools.map((s) => (
            <SchoolCard key={s.id} s={s} locale={locale} t={t} />
          ))}
        </div>
      </section>
      <JsonLd data={ld} />
    </>
  );
}

function Review({ r, school, locale, t }: P & { r: DirectoryReview; school: string }) {
  const d = t.directory;
  const name = fill(r.author_kind === 'parent' ? d.reviewParent : d.reviewStudent, { name: r.author_label });
  return (
    <li className={styles.review}>
      <p className="title-m">{name}</p>
      <p className={`body-m muted ${styles.meta}`}>
        <Stars value={r.rating} label={r.rating === 1 ? d.oneStar : fill(d.stars, { n: r.rating })} />
        <span>{monthYear(r.created_at, locale)}</span>
      </p>
      {r.body && <p className="body-l">{r.body}</p>}
      {r.reply && (
        <div className={styles.reply}>
          <p className="label-l">{fill(d.answerFrom, { school })}</p>
          <p className="body-m">{r.reply.body}</p>
        </div>
      )}
    </li>
  );
}

/** The structured data search engines read: the school, its address, rating and newest reviews. */
function schoolLd(s: School, locale: Locale, t: Messages) {
  const url = site + localePath(locale, directoryPaths.school(s));
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'EducationalOrganization'],
    '@id': `${site}/schools/#${s.id}`,
    name: s.name,
    url,
    description: schoolDescription(s, t),
    ...(s.website ? { sameAs: [s.website] } : {}),
    ...(s.phone_e164 || s.home.phone_e164 ? { telephone: s.phone_e164 ?? s.home.phone_e164 } : {}),
    ...(s.email ? { email: s.email } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(s.home.address_line ? { streetAddress: s.home.address_line } : {}),
      ...(s.home.city ? { addressLocality: s.home.city } : {}),
      ...(s.home.postal_code ? { postalCode: s.home.postal_code } : {}),
      addressCountry: s.home.country,
    },
    ...(s.home.lat != null && s.home.lng != null ? { geo: { '@type': 'GeoCoordinates', latitude: s.home.lat, longitude: s.home.lng } } : {}),
    ...(s.instruments.length ? { knowsAbout: s.instruments.map((i) => instrumentName(i, locale)) } : {}),
    ...(s.rating.avg && s.rating.count
      ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: s.rating.avg, reviewCount: s.rating.count, bestRating: 5, worstRating: 1 } }
      : {}),
    ...(s.reviews.length
      ? {
          review: s.reviews.map((r) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: r.author_label },
            datePublished: r.created_at.slice(0, 10),
            reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
            ...(r.body ? { reviewBody: r.body } : {}),
          })),
        }
      : {}),
  };
}

function JsonLd({ data }: { data: unknown }) {
  // '<' is escaped so a school's text can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** /schools/<country>/<city>/<slug>/: one school (W08), its newest reviews (W29) and how to reach it. */
export function SchoolPage({ locale, t, school: s }: P & { school: School }) {
  const d = t.directory;
  const city = directory.cities.find((c) => c.country === s.home.country && c.citySlug === s.home.city_slug);
  const appLink = `/open/schools/${s.id}`;
  const claimLink = links.schoolsDashboard ? `${links.schoolsDashboard}/?claim=${s.id}` : null;
  const names = s.instruments.map((i) => instrumentName(i, locale));
  const phone = s.phone_e164 ?? s.home.phone_e164;
  const map = s.home.lat != null && s.home.lng != null ? `https://www.openstreetmap.org/?mlat=${s.home.lat}&mlon=${s.home.lng}#map=17/${s.home.lat}/${s.home.lng}` : null;
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Crumbs
            locale={locale}
            t={t}
            items={[
              { href: pagePaths.directory, label: d.indexTitle },
              ...(city ? [{ href: directoryPaths.city(city), label: city.city }] : []),
              { label: s.name },
            ]}
          />
          <h1 className="display">{s.name}</h1>
          <p className={`body-l ${styles.meta}`}>
            {s.rating.avg ? <Stars value={s.rating.avg} label={ratingText(s, t, locale)} /> : null}
            <span>{ratingText(s, t, locale)}</span>
          </p>
          <p className={styles.tags}>
            <span className={s.is_claimed ? styles.tagOn : styles.tag}>{s.is_claimed ? d.onMusicJourney : d.notOnYet}</span>
            {s.accepts_trials && <span className={styles.tag}>{d.trialTag}</span>}
            {s.is_hiring && <span className={styles.tag}>{d.hiringTag}</span>}
          </p>
          <div className="actions">
            <a className={buttonClass('filled', 'btn-large')} href={appLink}>
              <Icon name="open_in_new" />
              {d.openInApp}
            </a>
            {phone && (
              <a className={buttonClass('outlined', 'btn-large')} href={`tel:${phone}`}>
                <Icon name="call" />
                {d.call}
              </a>
            )}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap columns">
          <div className={styles.main}>
            {s.description && (
              <div>
                <h2 className="headline-s">{d.about}</h2>
                <p className="body-l" style={{ marginTop: 12, whiteSpace: 'pre-line' }}>
                  {s.description}
                </p>
              </div>
            )}
            {names.length > 0 && (
              <div>
                <h2 className="headline-s">{d.instruments}</h2>
                <p className={styles.tags} style={{ marginTop: 12 }}>
                  {names.map((n) => (
                    <span key={n} className={styles.tag}>
                      {n}
                    </span>
                  ))}
                </p>
              </div>
            )}
            {s.is_claimed && (
              <div>
                <h2 className="headline-s">{d.reviews}</h2>
                {s.reviews.length === 0 ? (
                  <p className="body-l muted" style={{ marginTop: 12 }}>
                    {d.noReviews}
                  </p>
                ) : (
                  <ul className={styles.reviews}>
                    {s.reviews.map((r) => (
                      <Review key={r.id} r={r} school={s.name} locale={locale} t={t} />
                    ))}
                  </ul>
                )}
                <p className="body-m muted" style={{ marginTop: 12 }}>
                  {d.reviewsNote}
                </p>
                <p style={{ marginTop: 8 }}>
                  <a className={buttonClass('text')} href={`${appLink}/reviews`}>
                    {s.rating.count > s.reviews.length ? fill(d.allReviews, { n: s.rating.count }) : d.writeInApp}
                  </a>
                </p>
              </div>
            )}
          </div>
          <div className={styles.side}>
            <div className="card">
              <h2 className="title-l">{d.contactTitle}</h2>
              {s.branches
                .filter((b) => b.address_line || b.city)
                .map((b) => (
                  <p key={b.id} className="info">
                    <Icon name="location_on" />
                    <span>
                      {s.branches.length > 1 && b.name && <strong>{b.name}: </strong>}
                      {[b.address_line, [b.postal_code, b.city].filter(Boolean).join(' ')].filter(Boolean).join(', ')}
                    </span>
                  </p>
                ))}
              {phone && (
                <p className="info">
                  <Icon name="call" />
                  <a href={`tel:${phone}`} dir="ltr">
                    {phone}
                  </a>
                </p>
              )}
              {s.email && (
                <p className="info">
                  <Icon name="mail" />
                  <a href={`mailto:${s.email}`}>{s.email}</a>
                </p>
              )}
              {s.website && (
                <p className="info">
                  <Icon name="language" />
                  <a href={s.website} rel="nofollow noopener" dir="ltr">
                    {s.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </a>
                </p>
              )}
              {map && (
                <p className="info">
                  <Icon name="map" />
                  <a href={map} rel="noopener">
                    {d.mapOpen}
                  </a>
                </p>
              )}
              <p className="body-s muted">
                <a href="https://www.openstreetmap.org/copyright" rel="noopener">
                  {d.osmCredit}
                </a>
              </p>
            </div>
            {s.is_claimed ? (
              <div className="card">
                <h2 className="title-l">{s.accepts_trials ? d.trialTitle : d.joinTitle}</h2>
                <p className="body-m muted">{s.accepts_trials ? d.trialText : d.joinText}</p>
                <div className="actions" style={{ marginTop: 8 }}>
                  <a className={buttonClass('tonal')} href={appLink}>
                    <Icon name="open_in_new" />
                    {d.openInApp}
                  </a>
                </div>
              </div>
            ) : (
              <div className="card">
                <h2 className="title-l">{d.unclaimedTitle}</h2>
                <p className="body-m muted">{d.unclaimedText}</p>
                {claimLink && (
                  <div className="actions" style={{ marginTop: 8 }}>
                    <a className={buttonClass('tonal')} href={claimLink} rel="noopener">
                      <Icon name="verified" />
                      {d.claim}
                    </a>
                  </div>
                )}
              </div>
            )}
            {!s.is_claimed && <p className="body-s muted">{d.unclaimedNote}</p>}
            <p className="body-s">
              <Link href={localePath(locale, pagePaths.contact)}>{d.mistake}</Link>
            </p>
          </div>
        </div>
      </section>
      <JsonLd data={schoolLd(s, locale, t)} />
    </>
  );
}
