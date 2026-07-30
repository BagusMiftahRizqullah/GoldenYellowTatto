export interface DepositTier {
  id: string;
  name: string;
  description: string;
  amount: number;
  maxAmount?: number;
}

export const DEFAULT_DEPOSIT_TIERS: DepositTier[] = [
  {
    id: "small",
    name: "Small Size",
    description: "Ukuran maksimal 10 × 10 cm",
    amount: 500_000,
  },
  {
    id: "medium",
    name: "Medium Size",
    description: "Ukuran maksimal 30 × 15 cm",
    amount: 1_000_000,
  },
  {
    id: "large-coverage",
    name: "Large Coverage",
    description: "Half sleeve, half back, full chest, atau half leg",
    amount: 2_500_000,
  },
  {
    id: "full-coverage",
    name: "Full Coverage",
    description: "Full sleeve, full back, full leg, dan coverage besar lainnya",
    amount: 4_000_000,
    maxAmount: 5_000_000,
  },
];

function isValidTier(value: unknown): value is DepositTier {
  if (!value || typeof value !== "object") return false;
  const tier = value as Partial<DepositTier>;
  return (
    typeof tier.id === "string" &&
    tier.id.length > 0 &&
    typeof tier.name === "string" &&
    tier.name.length > 0 &&
    typeof tier.description === "string" &&
    Number.isFinite(Number(tier.amount)) &&
    Number(tier.amount) > 0 &&
    (tier.maxAmount === undefined ||
      (Number.isFinite(Number(tier.maxAmount)) &&
        Number(tier.maxAmount) >= Number(tier.amount)))
  );
}

export function parseDepositTiers(raw: unknown): DepositTier[] {
  if (!raw) return DEFAULT_DEPOSIT_TIERS;

  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!Array.isArray(parsed)) return DEFAULT_DEPOSIT_TIERS;

    const tiers = parsed.filter(isValidTier).map((tier) => ({
      ...tier,
      amount: Number(tier.amount),
      maxAmount:
        tier.maxAmount === undefined ? undefined : Number(tier.maxAmount),
    }));

    return tiers.length > 0 ? tiers : DEFAULT_DEPOSIT_TIERS;
  } catch {
    return DEFAULT_DEPOSIT_TIERS;
  }
}

export function findDepositTier(
  tiers: DepositTier[],
  tierId: string,
): DepositTier | null {
  return tiers.find((tier) => tier.id === tierId) ?? null;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDepositRange(tier: DepositTier): string {
  if (tier.maxAmount && tier.maxAmount > tier.amount) {
    return `${formatRupiah(tier.amount)} – ${formatRupiah(tier.maxAmount)}`;
  }
  return formatRupiah(tier.amount);
}
