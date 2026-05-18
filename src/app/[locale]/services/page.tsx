import { Services } from "./_ui";
import { PageWrapper, SubpageHeader } from "@/components";
import { getTranslations } from "next-intl/server";

const ServicesPage: React.FC = async () => {
  const routesT = await getTranslations("routes");
  return (
    <PageWrapper pageLabel="services">
      <main>
        <SubpageHeader title={routesT("services.text")} />
        <Services />
      </main>
    </PageWrapper>
  );
};

export default ServicesPage;
