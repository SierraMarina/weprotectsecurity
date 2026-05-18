import LanguageOptions from "./LanguageOptions";
import { LOCALES } from "@/constants";
import type { LocaleOption, Messages } from "@/types";
import { getLocale, getMessages } from "next-intl/server";

type TranslateButtonProps = {
  className?: string;
};

const TranslateButton: React.FC<TranslateButtonProps> = async ({
  className,
}) => {
  const getLocalizedMessages = async () => {
    const messagesMap: Messages = {} as Messages;

    for (const locale of LOCALES) {
      const messages = await getMessages({ locale });
      messagesMap[locale] = messages as Messages[LocaleOption];
    }

    return messagesMap;
  };

  // Get the messages in all locales and the current locale
  const localizedMessages = await getLocalizedMessages();
  const currentLocale = await getLocale();

  return (
    <div
      className={`
        h-fit
        ${className}
      `}
    >
      {/* Language options */}
      <LanguageOptions
        localizedMessages={localizedMessages}
        currentLocale={currentLocale}
      />
    </div>
  );
};

export default TranslateButton;
