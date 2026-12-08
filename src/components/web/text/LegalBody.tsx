"use client";

import { useCallback } from "react";
import { rich } from "@/components/LegalSections";
import { useEditablePreview } from "@/hooks/usePreview";
import { resolveLegalContent, type LegalContent } from "@/lib/legalContent";

/**
 * A legal page (Privacy Policy, Card Terms) in the new design's text layout.
 *
 * Same content model and the same CMS live-preview wiring as the old
 * LegalSections: every editable string keeps its `data-cms-field` path (and
 * `data-cms-raw` for the markdown-ish fields), so inline editing in the CMS
 * preview iframe still works.
 */
export default function LegalBody({
  initialContent,
  defaults,
}: {
  initialContent: LegalContent;
  defaults: LegalContent;
}) {
  const { content, rootRef } = useEditablePreview(
    initialContent,
    useCallback((raw: unknown) => resolveLegalContent(defaults, raw), [defaults]),
  );
  const { header, body } = content;

  return (
    <div ref={rootRef} className="ar-body tx-legal">
      {header.effectiveDate && (
        <p className="ar-meta" data-ar="rv" data-cms-field="header.effectiveDate">
          {header.effectiveDate}
        </p>
      )}
      <h1 data-ar="rv">
        <span data-cms-field="header.white">{header.white}</span>{" "}
        <span data-cms-field="header.accent">{header.accent}</span>
      </h1>
      <div className="ar-text" data-ar="rv">
        {body.sections.map((s, i) => (
          <div key={i}>
            {s.heading && <h2 data-cms-field={`body.sections.${i}.heading`}>{s.heading}</h2>}
            {s.body && (
              <p data-cms-field={`body.sections.${i}.body`} data-cms-raw={s.body} data-cms-multiline>
                {rich(s.body)}
              </p>
            )}
            {s.items && s.items.length > 0 && (
              <ul>
                {s.items.map((it, j) => (
                  <li key={j} data-cms-field={`body.sections.${i}.items.${j}`} data-cms-raw={it}>
                    {rich(it)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
