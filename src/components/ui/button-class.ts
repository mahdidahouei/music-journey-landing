export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text';

/** Class names of a Material 3 button (shared by server and client components). */
export const buttonClass = (variant: ButtonVariant, extra = '') => `btn btn-${variant} state${extra ? ` ${extra}` : ''}`;
