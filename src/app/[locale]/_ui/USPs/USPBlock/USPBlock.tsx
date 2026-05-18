import { SplitText } from "@/components";
import { ShieldIcon } from "@/components/icons";

type USPBlockProps = {
  title: string;
  paragraph: string;
};

const USPBlock: React.FC<USPBlockProps> = ({ title, paragraph }) => {
  return (
    <div
      className={`
        flex flex-col items-center gap-6 text-center max-w-110
        de:min-w-60 de:max-w-70
      `}
    >
      {/* Icon */}
      <ShieldIcon className="w-16 h-16 text-primary-blue" />

      {/* Title */}
      <h4 className="text-primary-blue">
        <SplitText text={title} />
      </h4>

      {/* Description */}
      <p className="text-small font-extralight">{paragraph}</p>
    </div>
  );
};

export default USPBlock;
