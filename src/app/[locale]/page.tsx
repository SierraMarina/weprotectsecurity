import {
  Hero,
  USPs,
  ServicesOverview,
  AboutOverview,
  ApplyOverview,
} from "./_ui";
import { PageWrapper } from "@/components";

const HomePage: React.FC = () => {
  return (
    <PageWrapper pageLabel="home">
      <main>
        <Hero />
        <USPs />
        <ServicesOverview />
        <AboutOverview />
        <ApplyOverview />
      </main>
    </PageWrapper>
  );
};

export default HomePage;
