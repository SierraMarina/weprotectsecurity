import { BackgroundImage } from "@/components";
import { BackgroundLogo } from "@/components/icons";
import { subpageHeaderBg, subpageHeaderBgDe } from "@/images";

type SubpageHeaderProps = {
  title: string;
  subtitle?: string;
};

const SubpageHeader: React.FC<SubpageHeaderProps> = ({ title, subtitle }) => {
  return (
    <header
      className={`
        relative flex justify-center w-full h-96 bg-primary-blue overflow-hidden
      `}
    >
      {/* Background image (mobile) */}
      <BackgroundImage
        className="de:hidden"
        src={subpageHeaderBg}
        alt={title}
      />

      {/* Background image (desktop) */}
      <BackgroundImage
        className="hidden de:flex"
        src={subpageHeaderBgDe}
        alt={title}
      />

      {/* Background logo */}
      <BackgroundLogo
        className={`
          z-10 absolute left-1/2 rotate-[-12deg] w-[600px] h-[600px] -top-12
        `}
      />

      {/* Heading */}
      <div
        className={`
          z-20 flex flex-col justify-end text-center text-white
          gap-2 pb-24
        `}
      >
        {/* Title */}
        <h1>{title}</h1>

        {/* Subtitle */}
        {subtitle && <p className="text-medium">{subtitle}</p>}
      </div>
    </header>
  );
};

export default SubpageHeader;
