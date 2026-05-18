import { SectionContent } from "@/components/server";
import { healthcareImage } from "@/images";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

const Approach: React.FC = async () => {
  const approachT = await getTranslations("about.page.approach");

  return (
    <section
      className={`
        flex flex-col items-center w-full mt-16 mb-24
      `}
    >
      {/* Container */}
      <div
        className={`
          container-medium flex flex-col justify-center items-center gap-8
          w-5/6
          md:flex-row-reverse md:gap-20
        `}
      >
        {/* Content */}
        <div className="flex flex-col xs:w-115 md:min-w-75">
          <SectionContent
            className={`
              w-full gap-6 text-primary-blue
            `}
            title={approachT("title")}
            description={approachT("description")}
          />

          {/* Stripe */}
          <div
            className={`
              my-6 h-1.5 w-10 rounded-full bg-primary-blue
              xs:my-8 xs:h-1.5 xs:w-12
            `}
          />

          {/* Subtitle */}
          <p className="text-large italic font-semibold leading-tight">
            {approachT("subtitle")}
          </p>
        </div>

        {/* Image */}
        <figure
          className={`
            relative flex w-full h-75 max-w-125
            md:w-5/6 md:min-w-88 md:max-w-100 md:min-h-88
          `}
        >
          {/* Background shadow */}
          <div
            className={`
              absolute -right-6 -bottom-6
              w-full h-full 
              bg-primary-beige 
              rounded-2xl
            `}
          />
          <Image
            className="object-cover object-right rounded-2xl"
            src={healthcareImage}
            alt="Healthcare Services"
            fill={true}
            priority
            loading="eager"
          />
        </figure>
      </div>
    </section>
  );
};

export default Approach;
