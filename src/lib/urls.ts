import { SITE_URL } from "@/lib/env";

// A PrizeUp user's own referral link — the exact same long Play Store link the
// app itself shares (PrizeUp src/lib/config.ts → playStoreUrl). Play hands the
// `referrer` string back to the app on first launch (install referrer), and the
// app auto-applies `ref=<code>`, so this works with no website in between.
// `code` is a real profiles.referral_code from PrizeUp's own database.
//
// Older earningsaathi.com/i/<code> and /prizeup/<code> links already shared in
// the wild keep working (public/i, public/prizeup) — just don't issue new ones.
const ANDROID_PACKAGE = "com.earningsaathi.prizeup";
const REFERRER_KEY = "ref";

export function referralUrl(code: string): string {
  return `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}&referrer=${encodeURIComponent(
    `${REFERRER_KEY}=${code}`,
  )}`;
}

// The public, email-gated stats page a creator uses to check their installs.
// No login — the referral code (from the link) plus their email together
// unlock a read-only view of PrizeUp's real referrals table.
export function creatorStatsUrl(code: string): string {
  return `${SITE_URL}/creator/${code}`;
}
