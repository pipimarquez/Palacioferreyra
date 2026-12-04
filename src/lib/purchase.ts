const PURCHASE_KEY = "pf-purchase";

export const TICKET_PRICE = 5000;

export type TicketType = "general" | "reduced" | "free";

export type PurchaseDraft = {
  date: string;
  quantity: number;
  ticketType: TicketType;
  name: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  method: "tarjeta" | "mercadopago" | "paypal";
};

export const emptyDraft = (): PurchaseDraft => ({
  date: "",
  quantity: 1,
  ticketType: "general",
  name: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  method: "mercadopago",
});

export function loadDraft(): PurchaseDraft {
  try {
    const raw = localStorage.getItem(PURCHASE_KEY);
    return raw ? { ...emptyDraft(), ...(JSON.parse(raw) as PurchaseDraft) } : emptyDraft();
  } catch {
    return emptyDraft();
  }
}

export function saveDraft(draft: PurchaseDraft) {
  localStorage.setItem(PURCHASE_KEY, JSON.stringify(draft));
}

export function clearDraft() {
  localStorage.removeItem(PURCHASE_KEY);
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function totalFor(draft: PurchaseDraft) {
  if (draft.ticketType === "free") return 0;
  const unit = draft.ticketType === "reduced" ? TICKET_PRICE / 2 : TICKET_PRICE;
  return unit * draft.quantity;
}

export function upcomingDates(count = 6) {
  const dates: { iso: string; label: string; weekday: string }[] = [];
  const now = new Date();
  let cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  while (dates.length < count) {
    const day = cursor.getDay();
    // Closed Mondays
    if (day !== 1) {
      dates.push({
        iso: cursor.toISOString().slice(0, 10),
        weekday: cursor.toLocaleDateString("es-AR", { weekday: "long" }),
        label: cursor.toLocaleDateString("es-AR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
      });
    }
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1);
  }
  return dates;
}
