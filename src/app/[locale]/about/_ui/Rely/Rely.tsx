import { SectionContent } from "@/components/server";
import { aboutOverviewBgDe } from "@/images";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

const Rely: React.FC = async () => {
  const aboutPageT = await getTranslations("about.page");

  return (
    <section
      className={`
        flex flex-col items-center w-full mt-16 mb-4 overflow-hidden
      `}
    >
      {/* Container */}
      <div
        className={`
          container-medium flex flex-col items-center gap-14 w-11/12
          de:flex-row de:justify-center de:items-end de:gap-4
        `}
      >
        {/* Content */}
        <div
          className={`
            flex flex-col items-center gap-6 text-center
            de:items-start de:w-1/2 de:text-left
          `}
        >
          {/* Section content */}
          <SectionContent
            className={`
              text-primary-blue gap-4 w-5/6
              de:mr-20
            `}
            title={aboutPageT("security.title")}
            subtitle={aboutPageT("security.subtitle")}
            description={aboutPageT("security.description")}
            splitTitle={true}
          />

          {/* Stripe */}
          <div className="w-16 h-2 rounded-full bg-primary-blue de:mb-8" />
        </div>

        {/* Image */}
        <figure
          className={`
            relative flex min-w-200 h-100 overflow-x-hidden
            xs:min-w-full xs:rounded-xl
            de:w-1/2 de:min-w-100 de:h-75
          `}
        >
          <Image
            className="object-cover"
            src={aboutOverviewBgDe}
            alt="We Protect Security"
            sizes="900px"
            fill={true}
            priority={true}
          />
        </figure>
      </div>
    </section>
  );
};

export default Rely;
