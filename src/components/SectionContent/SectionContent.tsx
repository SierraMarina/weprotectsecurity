"use client";

import { ButtonLink, SplitText } from "@/components";

type SectionContentProps = {
  className?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  button?: {
    className?: string;
    color: "blue" | "beige" | "transparent" | "white";
    text: string;
    href: string;
  };
  splitTitle?: boolean;
};

const SectionContent: React.FC<SectionContentProps> = ({
  className = "",
  title,
  subtitle,
  description,
  button,
  splitTitle = false,
}) => {
  return (
    <div
      className={`
        flex flex-col text-primary-blue
        ${className}
      `}
    >
      {/* Subtitle */}
      {subtitle && <h5>{subtitle}</h5>}

      {/* Title */}
      {title && <h2>{splitTitle ? <SplitText text={title} /> : title}</h2>}

      {/* Description */}
      {description && <p className="text-mediumsmall">{description}</p>}

      {/* Button */}
      {button && (
        <ButtonLink
          className={`
            px-8 mt-5 xs:px-12 xs:mt-3
            ${button.className}
          `}
          color={button.color}
          href={button.href}
        >
          {button.text}
        </ButtonLink>
      )}
    </div>
  );
};

export default SectionContent;
