import { RichTextRenderer } from "@/components/server";
import type { Service } from "@/payload-types";
import type { RichText } from "@/types";
import Image from "next/image";

type ServiceBlockProps = {
  className?: string;
  service: Service;
  overview: boolean;
};

const ServiceBlock: React.FC<ServiceBlockProps> = ({
  className,
  service,
  overview,
}) => {
  return (
    <div
      className={`
        ${className}
      `}
    >
      {/* Icon */}
      <figure>
        <Image
          className={`
          z-10 absolute w-18 h-18 p-3 bg-primary-beige rounded-xl
          -translate-y-2/3 translate-7 shadow-gray-600 shadow-sm
        `}
          src={`${
            process.env.NEXT_PUBLIC_SERVER_URL
          }${typeof service.icon === "object" ? service.icon?.url : ""}`}
          alt={service.title || ""}
          width={100}
          height={100}
          priority={true}
          loading="eager"
        />
      </figure>

      {/* Image */}
      <figure
        className={`
          relative w-full h-60 overflow-hidden rounded-xl
          xs:w-90
        `}
      >
        <Image
          className="object-cover"
          src={`${
            process.env.NEXT_PUBLIC_SERVER_URL
          }${typeof service.image === "object" ? service.image?.url : ""}`}
          alt={service.title || ""}
          sizes="22.5rem"
          fill={true}
          priority={true}
          loading="eager"
        />
      </figure>

      {/* Content */}
      <div
        className={`
          flex flex-col gap-[1.5vw]
          xs:gap-2 mt-6
        `}
      >
        {/* Service title */}
        <h6>{service.title}</h6>

        {/* Horizontal line */}
        <div className="h-0.5 bg-primary-blue" />

        {/* Description */}
        {overview && (
          <p className="text-mediumsmall">{service.shortDescription}</p>
        )}

        {/* Content */}
        {!overview && (
          <RichTextRenderer richText={service.longDescription as RichText} />
        )}
      </div>
    </div>
  );
};

export default ServiceBlock;
