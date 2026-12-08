"use client";

import * as React from "react";
import Link from "next/link";
import { persistCookieConsent, useCookieConsent } from "@/hooks/useCookieConsent";
import { usePreviewEditMode, usePreviewSlice } from "@/hooks/usePreview";
import { HOME_CONTENT_DEFAULTS, type HomeContent } from "@/lib/homeContent";
import type { ConsentStrings } from "@/i18n/consent";

export default function CookieConsent({
  content,
  strings,
}: {
  content?: HomeContent["cookieConsent"];
  /**
   * Translated copy for this page's language.
   *
   * When present it wins over `content`, which is the CMS's English. The CMS
   * fields stay wired up underneath so an editor can still reword the English
   * banner and watch it change in the live preview — that only ever happens on
   * an English URL, where `strings` is the English set anyway.
   */
  strings?: ConsentStrings;
}) {
  const consent = useCookieConsent();
  const { isPreview, editing } = usePreviewEditMode();
  // Live in preview; server-resolved value (or defaults) everywhere else.
  const cms = usePreviewSlice("cookieConsent", content ?? HOME_CONTENT_DEFAULTS.cookieConsent);
  // The link target always comes from the CMS: the privacy policy is
  // English-only, so there is nothing to translate about where it points.
  const data = strings
    ? {
        message: strings.message,
        acceptLabel: strings.accept,
        declineLabel: strings.decline,
        learnMoreUrl: cms.learnMoreUrl,
      }
    : cms;
  const [locallyDismissed, setLocallyDismissed] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);

  // While editing in the preview, force the banner visible (above the bottom
  // nav) so it can be edited regardless of the stored consent state.
  const forceShow = isPreview && editing;
  if (!forceShow) {
    if (locallyDismissed) return null;
    if (consent !== "pending") return null;
  }

  const handleDecision = (choice: "accepted" | "declined") => {
    if (forceShow) return; // editing — don't dismiss the banner
    persistCookieConsent(choice);
    // Let the card slide away before it unmounts.
    setLeaving(true);
    window.setTimeout(() => setLocallyDismissed(true), 260);
  };

  // Styles: .scc in app/web.css (glass card bottom-right; above the pill nav on phones).
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={strings?.label ?? "Cookie consent"}
      className={`scc${leaving ? " out" : ""}`}
      // Lift above the bottom nav while both are force-shown for editing.
      style={forceShow ? { bottom: "120px" } : undefined}
    >
      <div className="scc-top">
        <span className="scc-ic" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.5-3A3 3 0 0 1 14 5.5 3 3 0 0 1 12 3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="8.5" cy="11" r="1.2" fill="currentColor" />
            <circle cx="12.5" cy="15.5" r="1.2" fill="currentColor" />
            <circle cx="8" cy="16" r="1" fill="currentColor" />
            <circle cx="15.5" cy="12" r="1" fill="currentColor" />
          </svg>
        </span>
        <p className="scc-msg">
          <span data-cms-field="cookieConsent.message">{data.message}</span>{" "}
          <Link href={data.learnMoreUrl} data-cms-href="cookieConsent.learnMoreUrl">
            {strings?.learnMore ?? "Learn more"}
          </Link>
        </p>
      </div>
      <div className="scc-btns">
        <button
          type="button"
          className="scc-no"
          onClick={() => handleDecision("declined")}
          data-cms-field="cookieConsent.declineLabel"
        >
          {data.declineLabel}
        </button>
        <button
          type="button"
          className="scc-yes"
          onClick={() => handleDecision("accepted")}
          data-cms-field="cookieConsent.acceptLabel"
        >
          {data.acceptLabel}
        </button>
      </div>
    </div>
  );
}
