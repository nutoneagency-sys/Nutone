import type { ServiceItem } from "@/lib/services";
import { ServicesCard } from "./services-card";

export interface ServicesGridProps {
  services: ServiceItem[];
}

export function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-4 xl:gap-5">
      {services.map((service) => (
        <ServicesCard key={service.id} service={service} />
      ))}
    </div>
  );
}
