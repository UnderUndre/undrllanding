import { z } from "zod";

export const ServiceModeSchema = z.enum(["online", "offline_yerevan"]);
export type ServiceMode = z.infer<typeof ServiceModeSchema>;

export const ServiceStatusSchema = z.enum(["available", "busy", "paused"]);
export type ServiceStatus = z.infer<typeof ServiceStatusSchema>;

export const TrilingualTextSchema = z.object({
  ru: z.string().min(1),
  en: z.string().min(1),
  hy: z.string().min(1),
});
export type TrilingualText = z.infer<typeof TrilingualTextSchema>;

export const ServiceTierSchema = z.object({
  label: TrilingualTextSchema,
  priceDisplay: z.string().min(1),
  amdApprox: z.string().min(1).optional(),
  note: TrilingualTextSchema.optional(),
});
export type ServiceTier = z.infer<typeof ServiceTierSchema>;

export const PersonalServiceItemSchema = z.object({
  id: z
    .string()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, "Service id must be kebab-case ASCII"),
  modes: z.array(ServiceModeSchema).min(1),
  status: ServiceStatusSchema.default("available"),
  badge: TrilingualTextSchema,
  title: TrilingualTextSchema,
  subtitle: TrilingualTextSchema,
  priceDisplay: z.string().min(1),
  amdApprox: z.string().min(1).optional(),
  durationOrTurnaround: TrilingualTextSchema,
  tiers: z.array(ServiceTierSchema).min(1).optional(),
  inclusions: z.array(TrilingualTextSchema).min(1),
  rulesAndLimits: z.array(TrilingualTextSchema).min(1),
  prefillMessage: TrilingualTextSchema,
});
export type PersonalServiceItem = z.infer<typeof PersonalServiceItemSchema>;

export const PersonalServicesDataSchema = z
  .object({
    globalOfflineStatus: ServiceStatusSchema.default("available"),
    sectionBadge: TrilingualTextSchema,
    sectionTitle: TrilingualTextSchema,
    sectionSubtitle: TrilingualTextSchema,
    currencyDisclaimer: TrilingualTextSchema,
    legalSeparationNote: TrilingualTextSchema,
    onlineOnlyNotice: TrilingualTextSchema,
    services: z.array(PersonalServiceItemSchema).min(1),
  })
  .refine(
    (data) => {
      const ids = data.services.map((s) => s.id);
      return new Set(ids).size === ids.length;
    },
    { message: "Service ids in services.json must be unique", path: ["services"] },
  );
export type PersonalServicesData = z.infer<typeof PersonalServicesDataSchema>;

/**
 * Pure availability resolver: merges per-service status with global offline Yerevan state.
 * Hybrid services (online + offline_yerevan) stay available online when offline is paused.
 */
export function resolveEffectiveServiceStatus(
  service: Pick<PersonalServiceItem, "modes" | "status">,
  globalOfflineStatus: ServiceStatus,
): { status: ServiceStatus; onlineOnly: boolean } {
  if (service.status === "paused") return { status: "paused", onlineOnly: false };
  const hasOnline = service.modes.includes("online");
  const hasOffline = service.modes.includes("offline_yerevan");
  if (hasOffline && !hasOnline && globalOfflineStatus === "paused") {
    return { status: "paused", onlineOnly: false };
  }
  if (hasOffline && hasOnline && globalOfflineStatus === "paused") {
    return { status: service.status, onlineOnly: true };
  }
  if (service.status === "busy") return { status: "busy", onlineOnly: false };
  if (hasOffline && globalOfflineStatus === "busy") {
    return { status: "busy", onlineOnly: false };
  }
  return { status: "available", onlineOnly: false };
}
