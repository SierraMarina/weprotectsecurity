import { ServicesList } from "@/components/server";

const Services: React.FC = () => {
  return (
    <section className="flex flex-col items-center mt-36 mb-26">
      <ServicesList swiper={false} />
    </section>
  );
};

export default Services;
