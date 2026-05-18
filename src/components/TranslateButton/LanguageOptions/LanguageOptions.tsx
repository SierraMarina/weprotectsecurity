import LanguageOption from "./LanguageOption";
import { LOCALES } from "@/constants";
import { Messages } from "@/types";

type TranslateButtonProps = {
  className?: string;
  localizedMessages: Messages;
  currentLocale: string;
};

const TranslateButton: React.FC<TranslateButtonProps> = ({
  className,
  localizedMessages,
  currentLocale,
}) => {
  return (
    <div
      className={`
        flex
        ${className}
      `}
    >
      {/* Language options */}
      {LOCALES.map((locale, index) => (
        <div
          className={`
            flex items-center uppercase
          `}
          key={index}
        >
          {/* Option */}
          <LanguageOption
            className="text-small"
            localizedMessages={localizedMessages}
            locale={locale}
            currentLocale={currentLocale}
          />

          {/* Separating dot */}
          {index !== LOCALES.length - 1 && (
            <div className="w-1 h-1 bg-white rounded-full" />
          )}
        </div>
      ))}
    </div>
  );
};

export default TranslateButton;
