"use client";

import React, { useState } from "react";
import { useLang } from "@/context/lang-context";
import { pick } from "@/lib/i18n";
import {
  buildTelegramPrefillUrl,
  buildWhatsAppPrefillUrl,
} from "@/lib/messenger-links";
import {
  resolveEffectiveServiceStatus,
  type PersonalServiceItem,
  type PersonalServicesData,
} from "@/lib/schemas/service-schema";
import { getPersonalHubCopy } from "../locales";

type FilterMode = "all" | "online" | "offline_yerevan";

interface PersonalServicesViewProps {
  data: PersonalServicesData;
  telegramBaseUrl: string;
  whatsappBaseUrl: string;
}

export default function PersonalServicesView({
  data,
  telegramBaseUrl,
  whatsappBaseUrl,
}: PersonalServicesViewProps) {
  const { lang } = useLang();
  const ui = getPersonalHubCopy(lang).servicesSection;
  const [filter, setFilter] = useState<FilterMode>("all");

  const visibleServices = data.services.filter((service) => {
    if (filter === "all") return true;
    return service.modes.includes(filter);
  });

  const handleQuickRequest = (service: PersonalServiceItem) => {
    window.dispatchEvent(
      new CustomEvent("undr:personal-service-select", {
        detail: {
          serviceId: service.id,
          label: pick(service.title, lang),
        },
      }),
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      className="py-20 bg-white dark:bg-[#06020a] border-b border-brand-border transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-700 dark:text-orange-400 mb-3">
            {pick(data.sectionBadge, lang)}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
            {pick(data.sectionTitle, lang)}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-purple-200/80 text-sm sm:text-base leading-relaxed text-pretty">
            {pick(data.sectionSubtitle, lang)}
          </p>

          {/* Interactive mode filter buttons */}
          <div
            role="group"
            aria-label={ui.filterAriaLabel}
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2"
          >
            {(
              [
                { id: "all", label: ui.filterAll },
                { id: "online", label: ui.filterOnline },
                { id: "offline_yerevan", label: ui.filterOffline },
              ] as const
            ).map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(btn.id)}
                  className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-500 ${
                    active
                      ? "bg-slate-900 text-white border-slate-900 dark:bg-brand-orange dark:border-brand-orange dark:text-white"
                      : "bg-slate-50 text-slate-700 border-slate-300 hover:border-slate-500 dark:bg-[#110721] dark:text-purple-200 dark:border-purple-900/50 dark:hover:border-purple-600"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleServices.map((service) => {
            const effective = resolveEffectiveServiceStatus(
              service,
              data.globalOfflineStatus,
            );
            const prefillText = pick(service.prefillMessage, lang);
            const tgHref = buildTelegramPrefillUrl(telegramBaseUrl, prefillText);
            const waHref = buildWhatsAppPrefillUrl(whatsappBaseUrl, prefillText);
            const isPaused = effective.status === "paused";

            return (
              <article
                key={service.id}
                data-service-id={service.id}
                className="min-w-0 p-6 sm:p-7 bg-slate-50/70 dark:bg-[#110721]/85 rounded-2xl border border-slate-200 dark:border-brand-border flex flex-col justify-between transition-colors hover:border-slate-400 dark:hover:border-purple-700/60"
              >
                <div className="min-w-0">
                  {/* Editorial eyebrow & live availability text */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                      {pick(service.badge, lang)}
                    </span>
                    {effective.status === "paused" && (
                      <span className="text-xs font-semibold text-red-700 dark:text-red-400">
                        {ui.statusPaused}
                      </span>
                    )}
                    {effective.status === "busy" && (
                      <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                        {ui.statusBusy}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug text-balance">
                    {pick(service.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/80 leading-relaxed">
                    {pick(service.subtitle, lang)}
                  </p>

                  {/* Price & Duration Block */}
                  <div className="my-5 pb-4 border-b border-slate-200 dark:border-purple-900/40">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                        {service.priceDisplay}
                      </span>
                      {service.amdApprox && (
                        <span className="text-xs font-semibold text-slate-600 dark:text-purple-300/80 tabular-nums">
                          {service.amdApprox}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-xs text-slate-500 dark:text-purple-300/70">
                      {pick(service.durationOrTurnaround, lang)}
                    </div>
                  </div>

                  {/* Hybrid online-only notice */}
                  {effective.onlineOnly && (
                    <div className="mb-4 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-900 dark:text-amber-200">
                      {pick(data.onlineOnlyNotice, lang)}
                    </div>
                  )}

                  {/* Tier breakdown */}
                  {service.tiers && service.tiers.length > 0 && (
                    <div className="mb-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-purple-200 mb-2">
                        {ui.tiersLabel}
                      </div>
                      <ul className="space-y-2 text-xs">
                        {service.tiers.map((tier, idx) => (
                          <li
                            key={idx}
                            className="flex flex-col gap-0.5 py-1.5 px-2.5 rounded-lg bg-white dark:bg-[#090212] border border-slate-200/80 dark:border-purple-900/40"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-medium text-slate-800 dark:text-purple-100">
                                {pick(tier.label, lang)}
                              </span>
                              <span className="font-bold text-slate-900 dark:text-white shrink-0 tabular-nums">
                                {tier.priceDisplay}
                              </span>
                            </div>
                            {(tier.amdApprox || tier.note) && (
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-purple-300/70 tabular-nums">
                                <span>{tier.note ? pick(tier.note, lang) : ""}</span>
                                {tier.amdApprox && <span>{tier.amdApprox}</span>}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Inclusions */}
                  <div className="mb-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-purple-200 mb-2">
                      {ui.inclusionsLabel}
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-purple-200/85">
                      {service.inclusions.map((inc, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="text-emerald-700 dark:text-emerald-400 font-bold shrink-0"
                          >
                            ✓
                          </span>
                          <span>{pick(inc, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expandable Rules & Edge-case Limits */}
                  <details className="mb-5 pt-3 border-t border-slate-200 dark:border-purple-900/40 text-xs text-slate-600 dark:text-purple-200/75">
                    <summary className="min-h-[44px] flex items-center justify-between font-semibold text-slate-800 dark:text-purple-100 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-orange-500">
                      <span>{ui.rulesToggleLabel}</span>
                      <span aria-hidden="true" className="text-slate-400 dark:text-purple-400">
                        +
                      </span>
                    </summary>
                    <ul className="mt-2 space-y-1.5 pb-1 leading-relaxed list-disc pl-4">
                      {service.rulesAndLimits.map((rule, idx) => (
                        <li key={idx}>{pick(rule, lang)}</li>
                      ))}
                    </ul>
                  </details>
                </div>

                {/* Booking & Messenger Actions */}
                <div className="pt-2 space-y-2">
                  {isPaused ? (
                    <div className="min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-lg border border-slate-300 dark:border-purple-900/50 bg-slate-100 dark:bg-[#090212] text-xs font-medium text-slate-500 dark:text-purple-300/60 text-center">
                      {ui.pausedActionNotice}
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col sm:flex-row gap-2">
                        {tgHref && (
                          <a
                            href={tgHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-h-[44px] inline-flex items-center justify-center px-3.5 py-2.5 rounded-lg bg-brand-orange hover:bg-orange-600 text-white font-semibold text-xs text-center transition-colors focus-visible:outline-2 focus-visible:outline-orange-400"
                          >
                            {ui.telegramCta}
                          </a>
                        )}
                        {waHref && (
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-h-[44px] inline-flex items-center justify-center px-3.5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs text-center transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400"
                          >
                            {ui.whatsappCta}
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuickRequest(service)}
                        className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg font-semibold text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-500 ${
                          tgHref || waHref
                            ? "bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 dark:bg-[#090212] dark:hover:bg-purple-950/60 dark:text-purple-100 dark:border-purple-800/50"
                            : "bg-brand-orange hover:bg-orange-600 text-white"
                        }`}
                      >
                        {ui.quickRequestCta}
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Currency & Track 1 vs Track 2 Legal Separation Disclaimers */}
        <div className="mt-10 max-w-4xl mx-auto p-5 rounded-xl bg-slate-100/80 dark:bg-[#110721] border border-slate-200 dark:border-purple-900/40 text-xs text-slate-700 dark:text-purple-200/85 space-y-2 leading-relaxed">
          <p>{pick(data.currencyDisclaimer, lang)}</p>
          <p className="font-medium text-slate-800 dark:text-purple-100">
            {pick(data.legalSeparationNote, lang)}
          </p>
        </div>
      </div>
    </section>
  );
}
