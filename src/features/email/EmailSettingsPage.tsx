import type { Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { EmailSettings } from './EmailSettings';
import { notificationNames } from './names';

/** W33 at /<lang>/email-settings?token=, linked from every notification email. Not in search results. */
export function EmailSettingsPage({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section className="section">
      <div className="wrap">
        <h1 className="headline-l" style={{ marginBottom: 16 }}>
          {t.emailSettings.title}
        </h1>
        <EmailSettings texts={t.emailSettings} names={notificationNames[locale]} locale={locale} />
      </div>
    </section>
  );
}
