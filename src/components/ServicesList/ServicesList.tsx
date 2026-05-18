import ServiceBlock from "./ServiceBlock";
import { SwiperContainer } from "@/components";
import type { Service } from "@/payload-types";
import type { LocaleOption } from "@/types";
import { getCollection } from "@/utils/server";
import { getLocale } from "next-intl/server";

type ServicesListProps = {
  className?: string;
  swiper?: boolean;
};

const ServicesList: React.FC<ServicesListProps> = async ({
  className,
  swiper,
}) => {
  const locale = (await getLocale()) as LocaleOption;
  const services = (await getCollection("services", locale)) as Service[];

  if (swiper) {
    return (
      <SwiperContainer
        className={`
          ${className}
        `}
        spaceBetween={20}
      >
        {/* Services swiper */}
        {services.map((service, index) => (
          <ServiceBlock
            className="w-90 mt-20"
            key={index}
            service={service}
            overview={true}
          />
        ))}
      </SwiperContainer>
    );
  } else {
    return (
      <div
        className={`
          container-small flex flex-col gap-32 w-5/6
          ${className}
        `}
      >
        {/* Services list */}
        {services.map((service, index) => (
          <ServiceBlock key={index} service={service} overview={false} />
        ))}
      </div>
    );
  }
};

export default ServicesList;
