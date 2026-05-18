"use client";

import { useNavMenu } from "@/contexts";
import Link from "next/link";
import { useState } from "react";

type ButtonLinkProps = {
  className?: string;
  children: React.ReactNode;
  color?: "beige" | "blue" | "transparent" | "white";
  large?: boolean;
  href: string;
  closesNavMenu?: boolean;
  onClick?: () => void;
};

const ButtonLink: React.FC<ButtonLinkProps> = ({
  className,
  children,
  color = "beige",
  large = false,
  href,
  closesNavMenu = true,
  onClick,
}) => {
  const [isClicked, setIsClicked] = useState(false);
  const navMenu = useNavMenu();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (closesNavMenu) {
      navMenu.close();
    }

    if (href.startsWith("#")) {
      e.preventDefault();

      const targetElement = document.querySelector(href);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "start",
        });
      }
    } else {
      setIsClicked(true);
      setTimeout(() => setIsClicked(false), 1000);
    }

    if (onClick) {
      onClick();
    }
  };

  return (
    <Link
      className={`
        flex w-max items-center justify-center
        font-semibold transition-colors duration-200 border-2
        ${isClicked ? "opacity-70" : "opacity-100"}
        ${
          large
            ? "text-medium rounded-lg px-8 py-3"
            : "rounded-md py-2 text-small"
        }
        ${
          color === "beige"
            ? "border-primary-beige bg-primary-beige text-white " +
              "hover:bg-transparent"
            : color === "transparent"
              ? "border-primary-beige bg-transparent text-white " +
                "hover:bg-primary-beige hover:text-white"
              : color === "blue"
                ? "border-primary-blue bg-primary-blue text-white " +
                  "hover:bg-primary-beige hover:border-primary-beige " +
                  "hover:text-white"
                : color === "white"
                  ? "border-white bg-white text-primary-blue " +
                    "hover:bg-primary-beige hover:border-primary-beige " +
                    "hover:text-white"
                  : ""
        }
        ${className}
      `}
      href={href}
      onClick={handleClick}
    >
      {/* Text */}
      <span>{children}</span>
    </Link>
  );
};

export default ButtonLink;
