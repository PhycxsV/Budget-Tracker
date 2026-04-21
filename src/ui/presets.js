/** Shared layout + form tokens to keep class strings consistent. */

export const surfaceCard =
  'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/5 sm:p-8 ' +
  'transition-[box-shadow,border-color] duration-200 hover:border-slate-300/90 hover:shadow-md hover:shadow-slate-900/10';

export const fieldLabel = 'mb-2 block text-sm font-medium text-slate-700';

/** Tighter label for nested row fields (e.g. salary split lines). */
export const inlineFieldLabel = 'mb-1.5 block text-xs font-medium text-slate-600';

export const fieldErrorText = 'mt-2 text-sm leading-relaxed text-rose-600';

export const textInput =
  'block w-full rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-sm text-slate-900 ' +
  'shadow-sm outline-none transition placeholder:text-slate-400 ' +
  'hover:border-slate-300 ' +
  'focus:border-slate-300 focus:ring-2 focus:ring-slate-900/10 ' +
  'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500';

export const amountInput =
  'block w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-8 pr-3 text-sm text-slate-900 ' +
  'shadow-sm outline-none ring-slate-900/5 transition placeholder:text-slate-400 ' +
  'hover:border-slate-300 ' +
  'focus:border-slate-300 focus:ring-2 focus:ring-slate-900/10 ' +
  'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500';

export const selectInput =
  'block w-full rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-sm text-slate-900 ' +
  'shadow-sm outline-none ring-slate-900/5 transition ' +
  'hover:border-slate-300 ' +
  'focus:border-slate-300 focus:ring-2 focus:ring-slate-900/10 ' +
  'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500';

export const primaryButton =
  'inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium ' +
  'text-white shadow-sm transition hover:bg-slate-800 active:translate-y-[0.5px] ' +
  'focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 ' +
  'disabled:pointer-events-none disabled:opacity-50';

export const quietButton =
  'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 ' +
  'shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100 ' +
  'focus:outline-none focus:ring-2 focus:ring-slate-900/10';

export const listRow =
  'flex flex-col gap-4 border-b border-slate-100 py-5 transition-colors last:border-b-0 ' +
  'sm:flex-row sm:items-center sm:justify-between sm:gap-6 ' +
  'hover:bg-slate-50/70';
