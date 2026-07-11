"use client";

import { useState, useEffect } from "react";
import { Save, Plus, Trash2, Loader2, CheckCircle } from "lucide-react";

interface PaymentMethod {
  id: string;
  bank: string;
  accountNumber: string;
  accountName: string;
}

export default function BookingFormPage() {
  const [depositAmount, setDepositAmount] = useState("100000");
  const [confirmMessage, setConfirmMessage] = useState("");
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [timeSlotsInput, setTimeSlotsInput] = useState("");
  const [maxBookings, setMaxBookings] = useState("3");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/booking-settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.booking_deposit_amount) {
          setDepositAmount(data.booking_deposit_amount);
        }
        if (data.booking_confirm_message) {
          setConfirmMessage(data.booking_confirm_message);
        }
        if (data.booking_payment_methods) {
          try {
            setPaymentMethods(JSON.parse(data.booking_payment_methods));
          } catch {
            setPaymentMethods([]);
          }
        }
        if (data.booking_time_slots) {
          setTimeSlotsInput(data.booking_time_slots);
        }
        if (data.booking_max_bookings) {
          setMaxBookings(data.booking_max_bookings);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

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

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/booking-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking_deposit_amount: depositAmount,
          booking_confirm_message: confirmMessage,
          booking_payment_methods: JSON.stringify(paymentMethods),
          booking_time_slots: timeSlotsInput,
          booking_max_bookings: maxBookings,
        }),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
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

      {/* Deposit Amount */}
      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.08em] uppercase flex items-center gap-2">
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Deposit Settings
        </h3>
        <div>
          <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2">
            Deposit Amount (Rp)
          </label>
          <input
            type="number"
            value={depositAmount}
            onChange={(e) => setDepositAmount(e.target.value)}
            placeholder="100000"
            className="w-full px-4 py-3 border border-[#ba8426]/10 bg-[#f4efed]/30 text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors"
          />
          <p className="text-[9px] text-[#A89F91]/60 mt-1">
            Deposit amount to be paid by customer when booking (in Rupiah)
          </p>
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
            No payment methods yet. Click "Add" to add one.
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
                  placeholder="Account Number"
                  className="w-full px-3 py-2 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                />
                <input
                  type="text"
                  value={pm.accountName}
                  onChange={(e) =>
                    updatePaymentMethod(pm.id, "accountName", e.target.value)
                  }
                  placeholder="Account Name"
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
          {saving ? "Saving..." : "Save Settings"}
        </button>

        {saved && (
          <span className="flex items-center gap-1.5 text-green-600 text-xs font-bold animate-in fade-in">
            <CheckCircle size={14} />
            Saved successfully!
          </span>
        )}
      </div>
    </div>
  );
}