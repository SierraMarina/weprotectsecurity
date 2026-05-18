import { SectionContent } from "@/components/server";
import { applyOverviewImage, applyOverviewImageDe } from "@/images";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

const ApplyOverview: React.FC = async () => {
  const applyT = await getTranslations("apply");
  const routesT = await getTranslations("routes");

  return (
    <section
      className={`
        relative flex justify-center w-full px-12 pt-16 overflow-hidden
        bg-gradient-to-tr from-white to-primary-gray h-150
        xs:h-165 xs:py-0
        md:h-95
      `}
    >
      {/* Container */}
      <div
        className={`
          container-small relative flex h-full
          xs:items-center xs:justify-between xs:w-5/6
        `}
      >
        {/* Section content */}
        <SectionContent
          className={`
            font-medium gap-7 w-5/6
            xs:items-start xs:gap-8 xs:w-3/5 xs:pb-32
            md:gap-6 md:w-80 md:py-4
          `}
          title={applyT("overview.title")}
          description={applyT("overview.description")}
          button={{
            color: "blue",
            text: applyT("overview.button"),
            href: routesT("apply.href"),
          }}
        />

        {/* Image for mobile screens */}
        <figure
          className={`
            absolute w-107 h-full -right-60
            xs:w-137 xs:-right-55
            de:hidden
          `}
        >
          <Image
            className="object-cover"
            src={applyOverviewImage}
            alt={applyT("overview.title")}
            fill
          />
        </figure>

        {/* Image for desktop screens */}
        <figure
          className={`
            hidden h-full 
            de:flex de:w-144
          `}
        >
          <Image
            className="object-contain"
            src={applyOverviewImageDe}
            alt={applyT("overview.title")}
            sizes="36rem"
          />
        </figure>
      </div>
    </section>
  );
};

export default ApplyOverview;
