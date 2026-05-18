"use client";

import { NavLink } from "@/components";
import { usePage } from "@/contexts";
import type { LocaleOption, LocaleMessages, Messages } from "@/types";

type LanguageOptionProps = {
  className?: string;
  localizedMessages: Messages;
  locale: string;
  currentLocale: string;
};

const LanguageOption: React.FC<LanguageOptionProps> = ({
  className,
  localizedMessages,
  locale,
  currentLocale,
}) => {
  const page = usePage();

  // Check if the locale is not the current locale
  if (locale !== currentLocale) {
    const route = (
      localizedMessages[currentLocale as LocaleOption] as LocaleMessages
    ).routes[page.currentPage];

    // Return a link for the translated route
    return (
      <NavLink
        className={`
          ${className}
        `}
        href={`${route[locale as LocaleOption]}/${page.currentSlug}`}
        target="_self"
      >
        {locale}
      </NavLink>
    );
  }

  // Return the current locale that is not a link
  return (
    <div
      className={`
        px-nav-link text-primary-beige
        ${className}
      `}
    >
      {locale}
    </div>
  );
};

export default LanguageOption;
