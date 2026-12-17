import { getActiveProjectConfig } from "@/lib/project-config";
import { loadPersonalServicesData } from "@/lib/schemas/service-loaders";
import PersonalServicesView from "./personal-services-view";

export default function PersonalServicesSection() {
  const config = getActiveProjectConfig();
  if (!config.hasPersonalServices) {
    return null;
  }

  const data = loadPersonalServicesData(config.slug);
  if (!data) {
    return null;
  }

  const telegramBaseUrl =
    config.social?.telegram ?? process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM ?? "";
  const whatsappBaseUrl =
    config.social?.whatsapp ?? process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP ?? "";

  return (
    <PersonalServicesView
      data={data}
      telegramBaseUrl={telegramBaseUrl}
      whatsappBaseUrl={whatsappBaseUrl}
    />
  );
}
