/** Muted slate / teal tones */
export const RING_COLORS = [
  '#0f766e',
  '#475569',
  '#0369a1',
  '#4f46e5',
  '#b45309',
  '#0d9488',
  '#64748b',
];

/**
 * @param {{ id: string; name: string; amount: number }[]} goalsWithAmounts
 * @param {number} cashBalance
 */
export function buildAllocationSegments(goalsWithAmounts, cashBalance) {
  const safeBalance = Number.isFinite(cashBalance) ? cashBalance : 0;
  const allocated = goalsWithAmounts.reduce(
    (s, g) => s + (Number.isFinite(g.amount) ? Math.max(0, g.amount) : 0),
    0,
  );

  const goalSegs = goalsWithAmounts
    .map((g, i) => ({
      key: g.id,
      label: g.name,
      amount: Number.isFinite(g.amount) ? Math.max(0, g.amount) : 0,
      color: RING_COLORS[i % RING_COLORS.length],
    }))
    .filter((s) => s.amount > 0);

  const hasGoals = goalSegs.length > 0;

  if (!hasGoals && safeBalance <= 0) {
    return {
      segments: [],
      totalRing: 0,
      cashBalance: safeBalance,
      allocated,
      unallocated: Math.max(0, safeBalance),
      overAllocated: false,
    };
  }

  if (!hasGoals && safeBalance > 0) {
    return {
      segments: [
        {
          key: '__cash__',
          label: 'Available cash',
          amount: safeBalance,
          color: '#cbd5e1',
        },
      ],
      totalRing: safeBalance,
      cashBalance: safeBalance,
      allocated: 0,
      unallocated: safeBalance,
      overAllocated: false,
    };
  }

  // Ring visualizes: savings goals + remaining cash (if any)
  const segments = [...goalSegs];
  if (safeBalance > 0) {
    segments.push({
      key: '__cash__',
      label: 'Available cash',
      amount: safeBalance,
      color: '#cbd5e1',
    });
  }

  const totalRing = segments.reduce((s, x) => s + x.amount, 0);

  return {
    segments,
    totalRing,
    cashBalance: safeBalance,
    allocated,
    unallocated: Math.max(0, safeBalance),
    overAllocated: safeBalance < 0,
  };
}
