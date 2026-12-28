import type { Locale } from '../locales';
import en from './en';
import es from './es';
import nl from './nl';
import tr from './tr';
import ru from './ru';
import fa from './fa';

export type Messages = typeof en;

const all: Record<Locale, Messages> = { en, es, nl, tr, ru, fa };

export const messages = (locale: Locale): Messages => all[locale];
