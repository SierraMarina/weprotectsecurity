import { QuoteForm } from "./_ui";
import { PageWrapper, SubpageHeader } from "@/components";
import { useTranslations } from "next-intl";

const QuotePage: React.FC = () => {
  const heroT = useTranslations("hero");

  return (
    <PageWrapper pageLabel="quote">
      <main>
        <SubpageHeader title={heroT("rightButton")} />
        <QuoteForm />
      </main>
    </PageWrapper>
  );
};

export default QuotePage;
