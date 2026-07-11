import { create } from "zustand";
import { format } from "date-fns";
import { bookSession } from "@/actions/bookSession";

/**
 * Kompres gambar client-side menjadi max 2 MB.
 * Menggunakan Canvas API untuk resize + quality reduction.
 */
async function compressImage(file: File, maxSizeMB: number = 2): Promise<File> {
  if (file.size <= maxSizeMB * 1024 * 1024) return file;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);

      const canvas = document.createElement("canvas");
      let { width, height } = img;

      const MAX_DIM = 1920;
      if (width > MAX_DIM || height > MAX_DIM) {
        if (width > height) {
          height = Math.round((height * MAX_DIM) / width);
          width = MAX_DIM;
        } else {
          width = Math.round((width * MAX_DIM) / height);
          height = MAX_DIM;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, width, height);

      const tryCompress = (quality: number) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Gagal kompresi gambar"));
              return;
            }

            if (blob.size <= maxSizeMB * 1024 * 1024 || quality <= 0.2) {
              const compressed = new File([blob], file.name, {
                type: "image/jpeg",
                lastModified: Date.now(),
              });
              resolve(compressed);
            } else {
              tryCompress(quality - 0.1);
            }
          },
          "image/jpeg",
          quality
        );
      };

      tryCompress(0.8);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Gagal membaca gambar"));
    };

    img.src = url;
  });
}

interface CustomerInfo {
  customerName: string;
  customerEmail: string;
  phone: string;
}

interface TattooDetail {
  style: string;
  placement: string;
  details: string;
  referenceFile: File | null;
}

interface BookingState {
  step: number;
  selectedDate: Date | undefined;
  selectedTime: string;
  customerInfo: CustomerInfo;
  tattooDetail: TattooDetail;
  dpProofFile: File | null;
  loading: boolean;
  success: boolean;
  error: string;
  resultMessage: string;

  // Computed
  canProceedStep1: () => boolean;
  canProceedStep2: () => boolean;
  canProceedStep3: () => boolean;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setSelectedDate: (date: Date | undefined) => void;
  setSelectedTime: (time: string) => void;
  setCustomerInfo: (info: CustomerInfo) => void;
  updateCustomerInfo: (partial: Partial<CustomerInfo>) => void;
  setTattooDetail: (detail: TattooDetail) => void;
  updateTattooDetail: (partial: Partial<TattooDetail>) => void;
  setDpProofFile: (file: File | null) => void;
  setLoading: (loading: boolean) => void;
  setSuccess: (success: boolean) => void;
  setError: (error: string) => void;
  setResultMessage: (msg: string) => void;
  reset: () => void;

  // Upload
  uploadViaPresigned: (file: File, prefix: string) => Promise<string>;

  // Submit
  submitBooking: () => Promise<void>;
}

const initialCustomerInfo: CustomerInfo = {
  customerName: "",
  customerEmail: "",
  phone: "",
};

const initialTattooDetail: TattooDetail = {
  style: "",
  placement: "",
  details: "",
  referenceFile: null,
};

const initialState = {
  step: 1,
  selectedDate: undefined as Date | undefined,
  selectedTime: "",
  customerInfo: initialCustomerInfo,
  tattooDetail: initialTattooDetail,
  dpProofFile: null as File | null,
  loading: false,
  success: false,
  error: "",
  resultMessage: "",
};

export const useBookingStore = create<BookingState>((set, get) => ({
  ...initialState,

  canProceedStep1: () => {
    const { selectedDate, selectedTime } = get();
    return !!(selectedDate && selectedTime);
  },

  canProceedStep2: () => {
    const { customerInfo, tattooDetail } = get();
    return !!(
      customerInfo.customerName &&
      customerInfo.customerEmail &&
      customerInfo.phone &&
      tattooDetail.style &&
      tattooDetail.placement
    );
  },

  canProceedStep3: () => {
    const { dpProofFile } = get();
    return !!dpProofFile;
  },

  setStep: (step) => set({ step }),
  nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 4) })),
  prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) })),

  setSelectedDate: (date) => set({ selectedDate: date }),
  setSelectedTime: (time) => set({ selectedTime: time }),

  setCustomerInfo: (info) => set({ customerInfo: info }),
  updateCustomerInfo: (partial) =>
    set((s) => ({ customerInfo: { ...s.customerInfo, ...partial } })),

  setTattooDetail: (detail) => set({ tattooDetail: detail }),
  updateTattooDetail: (partial) =>
    set((s) => ({ tattooDetail: { ...s.tattooDetail, ...partial } })),

  setDpProofFile: (file) => set({ dpProofFile: file }),
  setLoading: (loading) => set({ loading }),
  setSuccess: (success) => set({ success }),
  setError: (error) => set({ error }),
  setResultMessage: (msg) => set({ resultMessage: msg }),

  reset: () => set(initialState),

  /**
   * Upload file ke Minio via presigned URL.
   * Hindari limit 1 MB Next.js Server Action body.
   */
  uploadViaPresigned: async (file: File, prefix: string): Promise<string> => {
    // 1. Minta presigned URL dari server
    const res = await fetch("/api/upload/presigned", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileName: file.name,
        contentType: file.type || "image/jpeg",
        prefix,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: "Gagal request presigned URL" }));
      throw new Error(err.error || "Gagal request presigned URL");
    }

    const { presignedUrl, publicUrl } = await res.json();

    // 2. Upload langsung ke Minio via presigned URL
    const uploadRes = await fetch(presignedUrl, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type || "image/jpeg",
      },
    });

    if (!uploadRes.ok) {
      throw new Error(`Upload gagal (HTTP ${uploadRes.status})`);
    }

    return publicUrl;
  },

  submitBooking: async () => {
    const { selectedDate, selectedTime, customerInfo, tattooDetail, dpProofFile, uploadViaPresigned } = get();
    if (!selectedDate || !selectedTime) return;

    set({ loading: true, error: "", resultMessage: "" });

    try {
      let referenceImageUrl = "";
      if (tattooDetail.referenceFile) {
        const compressedRef = await compressImage(tattooDetail.referenceFile, 2);
        referenceImageUrl = await uploadViaPresigned(compressedRef, "ref/");
      }

      const compressedDp = await compressImage(dpProofFile!, 2);
      const dpProofUrl = await uploadViaPresigned(compressedDp, "dp/");

      const result = await bookSession({
        customerName: customerInfo.customerName,
        customerEmail: customerInfo.customerEmail,
        phone: customerInfo.phone,
        date: format(selectedDate, "yyyy-MM-dd"),
        slotTime: selectedTime,
        style: tattooDetail.style,
        placement: tattooDetail.placement,
        details: tattooDetail.details,
        referenceImageUrl: referenceImageUrl || undefined,
        dpProofUrl,
      });

      if (result.success) {
        set({ success: true, step: 4, resultMessage: result.message });

        if (result.icsContent) {
          const blob = new Blob([result.icsContent], {
            type: "text/calendar;charset=utf-8",
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `tattoo-appointment-${format(selectedDate, "yyyyMMdd")}.ics`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      } else {
        set({ error: result.error || "Booking failed. Please try again." });
      }
    } catch (err: any) {
      set({ error: err?.message || "Server error occurred. Please try again." });
    } finally {
      set({ loading: false });
    }
  },
}));