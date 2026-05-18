import { BackgroundImage, ButtonLink } from "@/components";
import { aboutOverviewBg, aboutOverviewBgDe } from "@/images";
import { getTranslations } from "next-intl/server";

const AboutOverview: React.FC = async () => {
  const aboutOverviewT = await getTranslations("about.overview");
  const routesT = await getTranslations("routes");

  return (
    <section
      className={`
        flex justify-center w-full pt-6
        md:p-12 overflow-hidden
      `}
    >
      {/* Container */}
      <div
        className={`
          container-large relative flex items-center justify-center
          w-full min-w-80 py-40 overflow-hidden
          xs:h-178
          md:h-128 md:rounded-2xl
        `}
      >
        {/* Background image for mobile screens */}
        <BackgroundImage
          className="de:hidden"
          src={aboutOverviewBg}
          alt={aboutOverviewT("subtitle")}
        />

        {/* Background image for desktop screens */}
        <BackgroundImage
          className="hidden de:flex"
          src={aboutOverviewBgDe}
          alt={aboutOverviewT("subtitle")}
        />

        {/* Content */}
        <div
          className={`
            z-10 flex flex-col items-center justify-center gap-7 w-3/4
            text-center text-white
            xs:w-103
            md:w-145
            lg:w-188
          `}
        >
          {/* Subtitle */}
          <h4 className="text-primary-beige">{aboutOverviewT("subtitle")}</h4>

          {/* Title */}
          <h1>{aboutOverviewT("title")}</h1>

          {/* Description */}
          <p className="text-medium font-light">
            {aboutOverviewT("description")}
          </p>

          {/* Button */}
          <ButtonLink
            className="px-12"
            color="beige"
            href={routesT("about.href")}
          >
            {aboutOverviewT("button")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};

export default AboutOverview;
