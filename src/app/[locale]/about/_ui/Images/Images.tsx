import { eventImage, managementImage } from "@/images";
import Image from "next/image";

const Images: React.FC = () => {
  return (
    <section
      className={`
        flex flex-col items-center w-full mb-16
      `}
    >
      {/* Container */}
      <div
        className={`
          container-medium flex justify-between items-center gap-4 w-full
          xs:w-11/12
        `}
      >
        {/* Event image */}
        <figure
          className={`
            relative flex w-1/2 h-100 overflow-hidden rounded-r-xl 
            xs:rounded-xl
            de:min-w-0 de:w-1/2 de:h-75
          `}
        >
          <Image
            className="object-cover"
            src={eventImage}
            alt="Event Management"
            sizes="592px"
            fill={true}
            priority={true}
          />
        </figure>

        {/* Management image */}
        <figure
          className={`
            relative flex w-1/2 h-100 overflow-hidden rounded-l-xl 
            xs:rounded-xl
            de:min-w-100 de:w-1/2 de:h-75
          `}
        >
          <Image
            className="object-cover"
            src={managementImage}
            alt="Management Services"
            sizes="592px"
            fill={true}
            priority={true}
          />
        </figure>
      </div>
    </section>
  );
};

export default Images;
