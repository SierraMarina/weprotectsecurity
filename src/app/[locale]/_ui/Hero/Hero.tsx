import { BackgroundImage, ButtonLink } from "@/components";
import { BackgroundLogo } from "@/components/icons";
import { heroBg, heroBgDe } from "@/images";
import { getTranslations } from "next-intl/server";

const Hero: React.FC = async () => {
  const heroT = await getTranslations("hero");
  const routesT = await getTranslations("routes");

  return (
    <section
      className={`
        font-open-sans relative flex justify-center w-full h-screen
        min-h-[max(160vw,600px)] max-h-[240vw] overflow-hidden
        md:min-h-[max(60vw,600px)] md:max-h-[max(1200px,60vw)]
      `}
    >
      {/* Background image for mobile screens */}
      <BackgroundImage
        className="object-top de:hidden"
        src={heroBg}
        alt={heroT("title")}
      />

      {/* Background image for desktop screens */}
      <BackgroundImage
        className="hidden de:flex"
        src={heroBgDe}
        alt={heroT("title")}
      />

      {/* Background logo */}
      <BackgroundLogo
        className={`
          desktop z-10 absolute min-w-96 min-h-96 
          right-[65%] rotate-[-20deg] -bottom-8
        `}
      />

      {/* Container */}
      <div
        className={`
          z-10 flex flex-col justify-end gap-8 w-5/6 pb-32 text-white
          xs:gap-8 xs:pb-56
          md:w-175 md:pb-32
          lg:w-225
        `}
      >
        {/* Title */}
        <h1 className="w-5/6 xs:w-95">{heroT("title")}</h1>

        {/* Description */}
        <p className="text-mediumsmall w-11/12 xs:w-105">
          {heroT("description")}
        </p>

        {/* Buttons */}
        <div
          className={`
            flex flex-col gap-3 xs:flex-row xs:gap-5
          `}
        >
          {/* Services button */}
          <ButtonLink
            className="px-7"
            color="transparent"
            href={routesT("services.href")}
          >
            {heroT("leftButton")}
          </ButtonLink>

          {/* Quote button */}
          <ButtonLink
            className="px-7"
            color="beige"
            href={routesT("quote.href")}
          >
            {heroT("rightButton")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};

export default Hero;
