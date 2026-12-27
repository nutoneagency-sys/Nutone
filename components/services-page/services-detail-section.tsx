import { SERVICE_GROUPS } from "@/lib/services-page";
import { ServicesDetailGroupEcommerce } from "./services-detail-group-ecommerce";
import { ServicesDetailGroupSystems } from "./services-detail-group-systems";
import { ServicesDetailGroupWebApps } from "./services-detail-group-webapps";
import { ServicesDetailGroupWebsites } from "./services-detail-group-websites";
import { ServicesDetailNav } from "./services-detail-nav";
import { ServicesSectionHeader } from "./services-section-header";

export function ServicesDetailSection() {
  const websitesGroup = SERVICE_GROUPS.find((g) => g.id === "websites");
  const ecommerceGroup = SERVICE_GROUPS.find((g) => g.id === "ecommerce");
  const webAppsGroup = SERVICE_GROUPS.find((g) => g.id === "web-apps");
  const systemsGroup = SERVICE_GROUPS.find((g) => g.id === "business-systems");

  return (
    <section
      id="detailed-services"
      data-services-section=""
      aria-labelledby="detailed-services-heading"
      className="relative w-full overflow-x-clip px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-14 lg:pb-32 lg:pt-24 xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <ServicesSectionHeader
          headingId="detailed-services-heading"
          eyebrow="Detailed Services"
          titlePrefix="Solutions for Every"
          titleAccent="Digital Need."
          subtitle="Eleven structured solutions across four disciplines — each designed to solve a clear business need, built cleanly, and delivered with UI/UX included."
          align="center"
        />

        <div className="mt-10 sm:mt-12">
          <ServicesDetailNav />
        </div>

        <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-24 lg:mt-20 lg:space-y-28">
          {websitesGroup ? (
            <ServicesDetailGroupWebsites group={websitesGroup} />
          ) : null}
          {ecommerceGroup ? (
            <ServicesDetailGroupEcommerce group={ecommerceGroup} />
          ) : null}
          {webAppsGroup ? (
            <ServicesDetailGroupWebApps group={webAppsGroup} />
          ) : null}
          {systemsGroup ? (
            <ServicesDetailGroupSystems group={systemsGroup} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
