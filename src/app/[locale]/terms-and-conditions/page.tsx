import { useTranslations } from "next-intl";

import PageWrapper from "@/components/PageWrapper/PageWrapper";
import SubpageHeader from "@/components/SubpageHeader/SubpageHeader";
import { TermsAndConditions } from "./_ui";

const TermsAndConditionsPage: React.FC = () => {
  const routesT = useTranslations("routes");

  return (
    <PageWrapper pageLabel="termsAndConditions">
      <main className="text-primary-blue">
        <SubpageHeader title={routesT("termsAndConditions.text")} />
        <TermsAndConditions />
      </main>
    </PageWrapper>
  );
};

export default TermsAndConditionsPage;
