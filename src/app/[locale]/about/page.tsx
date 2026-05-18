import { Approach, Images, Rely, Separator } from "./_ui";
import { PageWrapper, SubpageHeader } from "@/components";
import { getTranslations } from "next-intl/server";

const AboutPage: React.FC = async () => {
  const aboutPageT = await getTranslations("about.page");
  const routesT = await getTranslations("routes");

  return (
    <PageWrapper pageLabel="about">
      <main>
        <SubpageHeader
          title={routesT("about.text")}
          subtitle={aboutPageT("headerSubtitle")}
        />
        <Rely />
        <Images />
        <Separator />
        <Approach />
      </main>
    </PageWrapper>
  );
};

export default AboutPage;
