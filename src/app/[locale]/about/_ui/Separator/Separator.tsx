import { BackgroundLogo } from "@/components/icons";

const Separator: React.FC = () => {
  return (
    <section
      className={`
        w-full h-40 flex justify-end overflow-hidden
        bg-gradient-to-l from-primary-blue to-primary-blue/80
      `}
    >
      {/* Background logo */}
      <BackgroundLogo
        className={`
          h-60 rotate-24 translate-x-12 -translate-y-4
        `}
      />
    </section>
  );
};

export default Separator;
