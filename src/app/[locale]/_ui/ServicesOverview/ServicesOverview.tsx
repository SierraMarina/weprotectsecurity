import { SectionContent, ServicesList } from "@/components/server";
import { BackgroundLogo } from "@/components/icons";
import { getTranslations } from "next-intl/server";

const ServicesOverview: React.FC = async () => {
  const routesT = await getTranslations("routes");
  const servicesOverviewT = await getTranslations("services.overview");

  return (
    <section
      className={`
        flex flex-col items-center w-full pt-16 pb-8 overflow-hidden
      `}
    >
      {/* Container */}
      <div
        className={`
          container-medium relative w-5/6
        `}
      >
        {/* Background logo */}
        <BackgroundLogo
          className={`
            z-0 absolute -top-7 -right-32 w-80 rotate-[12deg]
            md:-top-0 md:-right-24 md:w-125 md:h-125
          `}
        />

        {/* Section content */}
        <SectionContent
          className="gap-4 max-w-136 mb-6"
          title={servicesOverviewT("title")}
          subtitle={servicesOverviewT("subtitle")}
          description={servicesOverviewT("description")}
          button={{
            color: "blue",
            text: servicesOverviewT("button"),
            href: routesT("services.href"),
          }}
        />

        {/* Swiper */}
        <ServicesList swiper={true} />
      </div>
    </section>
  );
};

export default ServicesOverview;
