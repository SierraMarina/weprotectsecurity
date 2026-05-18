import { PrivacyPolicy } from "./_ui";
import { PageWrapper, SubpageHeader } from "@/components";
import { getTranslations } from "next-intl/server";

const PrivacyPolicyPage: React.FC = async () => {
  const routesT = await getTranslations("routes");

  return (
    <PageWrapper pageLabel="privacyPolicy">
      <main className="text-primary-blue">
        <SubpageHeader title={routesT("privacyPolicy.text")} />
        <PrivacyPolicy />
      </main>
    </PageWrapper>
  );
};

export default PrivacyPolicyPage;
