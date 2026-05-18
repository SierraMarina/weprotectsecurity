import { ApplyForm } from "./_ui";
import { PageWrapper, SubpageHeader } from "@/components";
import { useTranslations } from "next-intl";

const ApplyPage: React.FC = () => {
  const routesT = useTranslations("routes");

  return (
    <PageWrapper pageLabel="apply">
      <main className="flex flex-col items-center ">
        <SubpageHeader title={routesT("apply.text")} />
        <ApplyForm />
      </main>
    </PageWrapper>
  );
};

export default ApplyPage;
