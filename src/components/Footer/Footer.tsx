"use client";

import { LogoLink } from "@/components";
import { CONTACTS, LEGAL_LINKS } from "@/constants";
import { useTranslations } from "next-intl";
import Link from "next/link";

const Footer: React.FC = () => {
  const routesT = useTranslations("routes");

  return (
    <footer
      className={`
        relative flex w-full bg-primary-blue justify-center py-20
      `}
      id="contact"
    >
      {/* Container */}
      <div
        className={`
          container-medium relative z-10 flex flex-col gap-20 text-white w-5/6
          de:w-4/5
        `}
      >
        {/* Logo and Contact container */}
        <div
          className={`
            flex flex-col gap-18 
            de:flex-row de:justiify-between
          `}
        >
          {/* Logo */}
          <LogoLink className="w-32 h-52" />

          {/* Contact Information */}
          <div
            className={`
              flex flex-col gap-7 de:ml-auto
            `}
          >
            {CONTACTS.map((contact, index) => (
              <Link
                className={`
                  flex gap-4 items-center
                `}
                key={index}
                href={contact.href}
                target="_blank"
              >
                {/* Icon */}
                <contact.Icon
                  className={`
                    w-16 h-16 rounded-full bg-white/20 text-white p-5
                  `}
                />

                {/* Text */}
                <span className="text-mediumsmall">{contact.text}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Legal links */}
        <div
          className={`
            flex flex-col text-small items-end gap-7 de:flex-row de:justify-end
          `}
        >
          {LEGAL_LINKS.map((legal, index) => (
            <Link
              className={`
                hover:text-primary-beige transition-colors duration-300
              `}
              key={index}
              href={routesT(`${legal.label}.href`)}
            >
              {routesT(`${legal.label}.text`)}
            </Link>
          ))}
          <span>
            © <Link href={routesT("home.href")}>We Protect Security</Link>{" "}
            {new Date().getFullYear()}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
