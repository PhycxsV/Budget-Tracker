/** Categories offered when logging income */
export const INCOME_CATEGORY_OPTIONS = [
  { value: 'salary', label: 'Salary' },
  { value: 'freelance', label: 'Freelance / contract' },
  { value: 'investment', label: 'Investment returns' },
  { value: 'gift', label: 'Gift / support' },
  { value: 'refund', label: 'Refund / reimbursement' },
  { value: 'other_income', label: 'Other income' },
];

/** Categories offered when logging expenses */
export const EXPENSE_CATEGORY_OPTIONS = [
  { value: 'food', label: 'Food & dining' },
  { value: 'bills', label: 'Bills & utilities' },
  { value: 'personal', label: 'Personal' },
  { value: 'transport', label: 'Transport' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'health', label: 'Health' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'other_expense', label: 'Other expense' },
];

const labelByValue = Object.fromEntries([
  ...INCOME_CATEGORY_OPTIONS.map(({ value, label }) => [value, label]),
  ...EXPENSE_CATEGORY_OPTIONS.map(({ value, label }) => [value, label]),
  ['savings', 'Savings'],
  ['other', 'Other'],
]);

export function getCategoryLabel(value) {
  return labelByValue[value] ?? value;
}

export function getCategoryOptions(transactionType) {
  return transactionType === 'income' ? INCOME_CATEGORY_OPTIONS : EXPENSE_CATEGORY_OPTIONS;
}
