// Payout modes a PrizeUp redemption can carry (`redemptions.mode`, enforced by
// redemptions_mode_check in PrizeUp's DB). Mirrors MODES in PrizeUp's
// src/app/(tabs)/rewards.tsx, including the jsonb `details` each one sends.
//
// The split that matters: gift-card modes are fulfilled with a code the app
// shows the user ("View code"); money/top-up modes are just paid out, and the
// app shows "Delivered" with no code. Writing anything into `code` for the
// latter would surface it in the app as a redeemable code, so it must stay null.

/** Modes fulfilled by handing the user a code. Null = legacy rows, which were all gift cards. */
const CODE_MODES = new Set(["google_play", "amazon", "infixmart"]);

export function needsCode(mode: string | null): boolean {
  return mode === null || CODE_MODES.has(mode);
}

const MODE_LABEL: Record<string, string> = {
  imps: "IMPS (bank / UPI)",
  upi: "UPI",
  google_play: "Google Play gift card",
  amazon: "Amazon gift card",
  infixmart: "InfixMart gift card",
  paypal: "PayPal",
  freefire: "Free Fire top-up",
};

export function modeLabel(mode: string | null): string {
  if (!mode) return "No mode on file";
  return MODE_LABEL[mode] ?? mode.replaceAll("_", " ");
}

export const DETAIL_LABELS: Record<string, string> = {
  upi: "UPI ID",
  name: "Account holder",
  account: "Account number",
  ifsc: "IFSC",
  target: "Pay to",
  email: "Email",
  phone: "Phone",
  country: "Country",
  channel: "Channel",
  contact: "Contact",
};

type Details = Record<string, unknown> | null;

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);

/** One-line "where does this go" summary for the withdrawals list. */
export function destinationSummary(mode: string | null, details: Details): string {
  if (!details) return "—";
  const d = (k: string) => str(details[k]);
  switch (mode) {
    case "imps":
      if (d("target") === "bank") {
        return `A/C ${d("account") ?? "—"}${d("ifsc") ? ` · ${d("ifsc")}` : ""}${d("name") ? ` (${d("name")})` : ""}`;
      }
      return `UPI ${d("upi") ?? "—"}`;
    case "upi":
      return `UPI ${d("upi") ?? "—"}${d("name") ? ` (${d("name")})` : ""}`;
    case "freefire":
      return `${d("channel") ?? "contact"}: ${d("contact") ?? "—"}`;
    default:
      return d("email") ?? d("phone") ?? "—";
  }
}
