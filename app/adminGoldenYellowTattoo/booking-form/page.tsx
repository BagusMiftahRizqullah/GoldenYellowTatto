"use client";

import { useState, useEffect } from "react";
import { Save, Plus, Trash2, Loader2, CheckCircle } from "lucide-react";
import { useBookingSettings, useUpdateBookingSettings } from "@/hooks/useAdminQueries";
import {
  DEFAULT_DEPOSIT_TIERS,
  formatDepositRange,
  parseDepositTiers,
  type DepositTier,
} from "@/lib/booking-deposit";

interface PaymentMethod {
  id: string;
  bank: string;
  accountNumber: string;
  accountName: string;
}

const DAY_LABELS: { value: number; label: string }[] = [
  { value: 0, label: "Minggu" },
  { value: 6, label: "Senin" },
  { value: 5, label: "Selasa" },
  { value: 4, label: "Rabu" },
  { value: 3, label: "Kamis" },
  { value: 2, label: "Jumat" },
  { value: 1, label: "Sabtu" },
];

export default function BookingFormPage() {
  const { data: settings, isLoading: loading } = useBookingSettings();
  const updateSettings = useUpdateBookingSettings();

  const [depositTiers, setDepositTiers] = useState<DepositTier[]>(
    DEFAULT_DEPOSIT_TIERS,
  );
  const [confirmMessage, setConfirmMessage] = useState("");
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [timeSlotsInput, setTimeSlotsInput] = useState("");
  const [maxBookings, setMaxBookings] = useState("3");
  const [operatingDays, setOperatingDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const saving = updateSettings.isPending;

  // Prefill from settings
  useEffect(() => {
    if (settings) {
      setDepositTiers(parseDepositTiers(settings.booking_deposit_tiers));
      if (settings.booking_confirm_message) {
        setConfirmMessage(settings.booking_confirm_message);
      }
      if (settings.booking_payment_methods) {
        try {
          setPaymentMethods(JSON.parse(settings.booking_payment_methods));
        } catch {
          setPaymentMethods([]);
        }
      }
      if (settings.booking_time_slots) {
        setTimeSlotsInput(settings.booking_time_slots);
      }
      if (settings.booking_max_bookings) {
        setMaxBookings(settings.booking_max_bookings);
      }
      if (settings.booking_operating_days) {
        try {
          setOperatingDays(JSON.parse(settings.booking_operating_days));
        } catch {
          setOperatingDays([0, 1, 2, 3, 4, 5, 6]);
        }
      }
    }
  }, [settings]);

  const addPaymentMethod = () => {
    setPaymentMethods([
      ...paymentMethods,
      {
        id: crypto.randomUUID(),
        bank: "",
        accountNumber: "",
        accountName: "",
      },
    ]);
  };

  const removePaymentMethod = (id: string) => {
    setPaymentMethods(paymentMethods.filter((pm) => pm.id !== id));
  };

  const updatePaymentMethod = (
    id: string,
    field: keyof Omit<PaymentMethod, "id">,
    value: string
  ) => {
    setPaymentMethods(
      paymentMethods.map((pm) =>
        pm.id === id ? { ...pm, [field]: value } : pm
      )
    );
  };

  const toggleOperatingDay = (day: number) => {
    setOperatingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const updateDepositTier = (
    id: string,
    field: "name" | "description" | "amount" | "maxAmount",
    value: string,
  ) => {
    setDepositTiers((current) =>
      current.map((tier) => {
        if (tier.id !== id) return tier;
        if (field === "amount") {
          return { ...tier, amount: Math.max(0, Number(value) || 0) };
        }
        if (field === "maxAmount") {
          return {
            ...tier,
            maxAmount: value === "" ? undefined : Math.max(0, Number(value) || 0),
          };
        }
        return { ...tier, [field]: value };
      }),
    );
  };

  const handleSave = () => {
    setSaved(false);
    setSaveError("");

    const invalidTier = depositTiers.find(
      (tier) =>
        !tier.name.trim() ||
        !tier.description.trim() ||
        tier.amount <= 0 ||
        (tier.maxAmount !== undefined && tier.maxAmount < tier.amount),
    );
    if (invalidTier) {
      setSaveError(
        `Periksa ${invalidTier.name || "tier DP"}: nama, kriteria, dan nominal harus valid; maximum DP tidak boleh lebih kecil dari minimum DP.`,
      );
      return;
    }

    updateSettings.mutate(
      {
        // Simpan format tier baru. Key lama dipertahankan sebagai fallback
        // untuk client lama dan diisi dengan nominal tier pertama.
        booking_deposit_tiers: JSON.stringify(depositTiers),
        booking_deposit_amount: String(
          depositTiers[0]?.amount ?? DEFAULT_DEPOSIT_TIERS[0].amount,
        ),
        booking_confirm_message: confirmMessage,
        booking_payment_methods: JSON.stringify(paymentMethods),
        booking_time_slots: timeSlotsInput,
        booking_max_bookings: maxBookings,
        booking_operating_days: JSON.stringify(operatingDays),
      },
      {
        onSuccess: () => {
          setSaved(true);
          setTimeout(() => setSaved(false), 3000);
        },
      }
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
          Booking Settings
        </h2>
        <p className="text-xs text-[#1A1A1A]/50 mt-1">
          Configure booking form including payment methods and deposit
        </p>
      </div>

      {/* Operating Days */}
      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.08em] uppercase flex items-center gap-2">
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Hari Operasional
        </h3>
        <p className="text-xs text-[#1A1A1A]/50">
          Pilih hari apa saja yang tersedia untuk booking. Hari yang tidak dicentang tidak akan bisa dipilih oleh customer.
        </p>
        <div className="flex flex-wrap gap-2">
          {DAY_LABELS.map((day) => (
            <label
              key={day.value}
              className={`flex items-center gap-2 px-4 py-2.5 border cursor-pointer transition-colors select-none ${
                operatingDays.includes(day.value)
                  ? "border-[#ba8426] bg-[#ba8426]/5 text-[#1a1512]"
                  : "border-[#C4BCB3]/40 bg-white text-[#A89F91]"
              }`}
            >
              <input
                type="checkbox"
                checked={operatingDays.includes(day.value)}
                onChange={() => toggleOperatingDay(day.value)}
                className="hidden"
              />
              <span className="text-xs font-medium">{day.label}</span>
            </label>
          ))}
        </div>
        <p className="text-[9px] text-[#A89F91]/60 mt-1">
          Customer hanya bisa memilih tanggal yang jatuh pada hari yang dicentang. Default: semua hari.
        </p>
      </div>

      {/* Deposit Amount */}
      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.08em] uppercase flex items-center gap-2">
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Deposit Settings
        </h3>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-[#1A1A1A]/50">
              DP dihitung dari kategori ukuran/coverage yang dipilih customer.
              Untuk rentang nominal, nilai minimum menjadi jumlah transfer awal.
            </p>
          </div>

          {depositTiers.map((tier, index) => (
            <div
              key={tier.id}
              className="border border-[#C4BCB3]/30 bg-[#f4efed]/20 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#ba8426]">
                  Tier {index + 1}
                </span>
                <span className="text-xs font-bold text-[#1a1512]">
                  {formatDepositRange(tier)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#A89F91] mb-1">
                    Category Name
                  </label>
                  <input
                    type="text"
                    value={tier.name}
                    onChange={(e) =>
                      updateDepositTier(tier.id, "name", e.target.value)
                    }
                    className="w-full px-3 py-2.5 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm focus:outline-none focus:border-[#ba8426]/50"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#A89F91] mb-1">
                    Size / Coverage Rule
                  </label>
                  <input
                    type="text"
                    value={tier.description}
                    onChange={(e) =>
                      updateDepositTier(tier.id, "description", e.target.value)
                    }
                    className="w-full px-3 py-2.5 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm focus:outline-none focus:border-[#ba8426]/50"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#A89F91] mb-1">
                    Minimum DP (Rp)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={tier.amount}
                    onChange={(e) =>
                      updateDepositTier(tier.id, "amount", e.target.value)
                    }
                    className="w-full px-3 py-2.5 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm focus:outline-none focus:border-[#ba8426]/50"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#A89F91] mb-1">
                    Maximum DP (Rp, optional)
                  </label>
                  <input
                    type="number"
                    min={tier.amount}
                    value={tier.maxAmount ?? ""}
                    placeholder="Same as minimum"
                    onChange={(e) =>
                      updateDepositTier(tier.id, "maxAmount", e.target.value)
                    }
                    className="w-full px-3 py-2.5 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm focus:outline-none focus:border-[#ba8426]/50"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2">
            Confirmation Message
          </label>
          <textarea
            value={confirmMessage}
            onChange={(e) => setConfirmMessage(e.target.value)}
            placeholder="Thank you! Your booking has been confirmed..."
            rows={3}
            className="w-full px-4 py-3 border border-[#ba8426]/10 bg-[#f4efed]/30 text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors resize-none"
          />
        </div>
      </div>

      {/* Time Slots Configuration */}
      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.08em] uppercase flex items-center gap-2">
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Available Time Slots
        </h3>
        <div>
          <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2">
            Time Slots (HH:MM format, comma separated)
          </label>
          <input
            type="text"
            value={timeSlotsInput}
            onChange={(e) => setTimeSlotsInput(e.target.value)}
            placeholder="10:00, 13:00, 15:00, 17:00"
            className="w-full px-4 py-3 border border-[#ba8426]/10 bg-[#f4efed]/30 text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors"
          />
          <p className="text-[9px] text-[#A89F91]/60 mt-1">
            Define available time slots for booking, separated by commas. Example: 09:00, 10:00, 13:00, 15:00
          </p>
        </div>
        <div>
          <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2">
            Max Bookings per Slot
          </label>
          <input
            type="number"
            value={maxBookings}
            onChange={(e) => setMaxBookings(e.target.value)}
            min="1"
            placeholder="3"
            className="w-full px-4 py-3 border border-[#ba8426]/10 bg-[#f4efed]/30 text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors"
          />
          <p className="text-[9px] text-[#A89F91]/60 mt-1">
            Maximum bookings allowed per same time slot
          </p>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.08em] uppercase flex items-center gap-2">
            <span className="w-1 h-4 bg-[#D4AF37]" />
            Payment Methods
          </h3>
          <button
            onClick={addPaymentMethod}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#ba8426] text-white text-[10px] font-extrabold uppercase tracking-[0.1em] hover:bg-[#c9952f] transition-colors"
          >
            <Plus size={14} />
            Add
          </button>
        </div>

        {paymentMethods.length === 0 && (
          <p className="text-xs text-[#A89F91] italic py-4">
            Belum ada metode pembayaran. Klik "Add" untuk menambahkan.
          </p>
        )}

        <div className="space-y-3">
          {paymentMethods.map((pm) => (
            <div
              key={pm.id}
              className="flex flex-col sm:flex-row gap-3 p-4 border border-[#C4BCB3]/20 bg-[#f4efed]/20"
            >
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={pm.bank}
                  onChange={(e) => updatePaymentMethod(pm.id, "bank", e.target.value)}
                  placeholder="Bank / E-Wallet Name"
                  className="w-full px-3 py-2 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                />
                <input
                  type="text"
                  value={pm.accountNumber}
                  onChange={(e) =>
                    updatePaymentMethod(pm.id, "accountNumber", e.target.value)
                  }
                  placeholder="Nomor Rekening"
                  className="w-full px-3 py-2 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                />
                <input
                  type="text"
                  value={pm.accountName}
                  onChange={(e) =>
                    updatePaymentMethod(pm.id, "accountName", e.target.value)
                  }
                  placeholder="Nama Pemilik Rekening"
                  className="w-full px-3 py-2 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                />
              </div>
              <button
                onClick={() => removePaymentMethod(pm.id)}
                className="shrink-0 flex items-center gap-1 px-3 py-2 border border-red-200 text-red-500 hover:bg-red-50 text-[10px] font-bold uppercase tracking-[0.05em] transition-colors self-start"
              >
                <Trash2 size={12} />
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-3 bg-[#ba8426] text-white text-xs font-extrabold uppercase tracking-[0.15em] hover:bg-[#c9952f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {saving ? "Menyimpan..." : "Simpan Pengaturan"}
        </button>

        {saved && (
          <span className="flex items-center gap-1.5 text-green-600 text-xs font-bold animate-in fade-in">
            <CheckCircle size={14} />
            Berhasil disimpan!
          </span>
        )}

        {saveError && (
          <span className="text-red-600 text-xs font-semibold max-w-md">
            {saveError}
          </span>
        )}
      </div>
    </div>
  );
}
