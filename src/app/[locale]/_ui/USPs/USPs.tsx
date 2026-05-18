import USPBlock from "./USPBlock";
import { getTranslations } from "next-intl/server";

const USPs: React.FC = async () => {
  const uspsT = await getTranslations("usps");

  return (
    <section
      className={`
        flex justify-center w-full px-6 py-20 bg-gray-100
        de:pt-16
      `}
    >
      {/* USPs Container */}
      <div
        className={`
          container-medium flex flex-col items-center gap-18 w-5/6
          de:flex-row de:justify-center de:items-start de:gap-13
          de:w-full de:px-4
        `}
      >
        {["security", "trust", "support"].map((label, index) => (
          <USPBlock
            key={index}
            title={uspsT(`${label}.title`)}
            paragraph={uspsT(`${label}.description`)}
          />
        ))}
      </div>
    </section>
  );
};

export default USPs;
