// Listener registration pricing, as shown on the registration summary.
export const LISTENER_FEES = { physical: 254, virtual: 167 } as const;
export const BANK_CHARGE_RATE = 0.058;

export function listenerTotal(mode: keyof typeof LISTENER_FEES) {
  const fee = LISTENER_FEES[mode];
  const bank = Math.round(fee * BANK_CHARGE_RATE * 100) / 100;
  return { fee, bank, total: Math.round((fee + bank) * 100) / 100 };
}
