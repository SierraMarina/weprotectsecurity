import { getTranslations } from "next-intl/server";

const TermsAndConditions: React.FC = async () => {
  const termsAndConditionsT = await getTranslations("termsAndConditions");
  const formsAndDataQuoteT = await getTranslations(
    "termsAndConditions.formsAndData.requestAQuoteForm",
  );
  const jobApplicationT = await getTranslations(
    "termsAndConditions.formsAndData.jobApplicationForm",
  );
  const userResponsibilityT = await getTranslations(
    "termsAndConditions.websiteUsage.userResponsibility",
  );

  return (
    <section
      className={`
        flex flex-col items-center w-full my-20
      `}
    >
      {/* Container */}
      <div
        className={`
          container-medium flex flex-col gap-12 w-5/6
        `}
      >
        {/* Introduction */}
        <div className="flex flex-col gap-6">
          <h3>{termsAndConditionsT("introduction.title")}</h3>
          <div>{termsAndConditionsT("introduction.description")}</div>
        </div>

        {/* Forms and Data */}
        <div className="flex flex-col">
          <h3>{termsAndConditionsT("formsAndData.title")}</h3>

          <div className="text-large my-6">
            {formsAndDataQuoteT("subtitle")}
          </div>
          <div>{formsAndDataQuoteT("description")}</div>
          <ul className="list-disc list-inside space-y-2 translate-x-4 mt-2">
            <li>{formsAndDataQuoteT("listOne")}</li>
            <li>{formsAndDataQuoteT("listTwo")}</li>
            <li>{formsAndDataQuoteT("listThree")}</li>
            <li>{formsAndDataQuoteT("listFour")}</li>
            <li>{formsAndDataQuoteT("listFive")}</li>
          </ul>

          <div className="text-large mt-8 mb-6">
            {jobApplicationT("subtitle")}
          </div>
          <div>{jobApplicationT("description")}</div>
          <ul className="list-disc list-inside space-y-2 translate-x-4 mt-3">
            <li>{jobApplicationT("listOne")}</li>
            <li>{jobApplicationT("listTwo")}</li>
            <li>{jobApplicationT("listThree")}</li>
            <li>{jobApplicationT("listFour")}</li>
            <li>{jobApplicationT("listFive")}</li>
          </ul>
        </div>

        {/* Personal data */}
        <div className="flex flex-col">
          <h3>{termsAndConditionsT("personalData.title")}</h3>
          <div className="mt-6">
            {termsAndConditionsT("personalData.descriptionTop")}
          </div>
          <ul className="list-disc list-inside space-y-2 translate-x-4 my-2">
            <li>{termsAndConditionsT("personalData.listOne")}</li>
            <li>{termsAndConditionsT("personalData.listTwo")}</li>
            <li>{termsAndConditionsT("personalData.listThree")}</li>
          </ul>
          <div>{termsAndConditionsT("personalData.descriptionBottom")}</div>
        </div>

        {/* Website usage */}
        <div className="flex flex-col">
          <h3>{termsAndConditionsT("websiteUsage.title")}</h3>

          <div className="text-large mt-8 mb-6">
            {termsAndConditionsT("websiteUsage.intellectualProperty.subtitle")}
          </div>
          <div>
            {termsAndConditionsT(
              "websiteUsage.intellectualProperty.description",
            )}
          </div>

          <div className="text-large mt-8 mb-6">
            {userResponsibilityT("subtitle")}
          </div>
          <div>{userResponsibilityT("description")}</div>
          <ul className="list-disc list-inside space-y-2 translate-x-4 mt-3">
            <li>{userResponsibilityT("listOne")}</li>
            <li>{userResponsibilityT("listTwo")}</li>
          </ul>
        </div>

        {/* Liability */}
        <div className="flex flex-col">
          <h3>{termsAndConditionsT("liability.title")}</h3>
          <div className="mt-6 mb-3">
            {termsAndConditionsT("liability.description")}
          </div>
          <ul className="list-disc list-inside space-y-2 translate-x-4">
            <li>{termsAndConditionsT("liability.listOne")}</li>
            <li>{termsAndConditionsT("liability.listTwo")}</li>
            <li>{termsAndConditionsT("liability.listThree")}</li>
          </ul>
        </div>

        {/* Third party links */}
        <div className="flex flex-col gap-6">
          <h3>{termsAndConditionsT("thirdPartyLinks.title")}</h3>
          <div>{termsAndConditionsT("thirdPartyLinks.description")}</div>
        </div>

        {/* Age restrictions */}
        <div className="flex flex-col gap-6">
          <h3>{termsAndConditionsT("ageRestrictions.title")}</h3>
          <div>{termsAndConditionsT("ageRestrictions.description")}</div>
        </div>

        {/* Modification of terms */}
        <div className="flex flex-col gap-6">
          <h3>{termsAndConditionsT("modificationOfTerms.title")}</h3>
          <div>{termsAndConditionsT("modificationOfTerms.description")}</div>
        </div>

        {/* Contact us */}
        <div className="flex flex-col">
          <h3>{termsAndConditionsT("contactUs.title")}</h3>
          <div className="mt-6">
            {termsAndConditionsT("contactUs.descriptionOne")}
          </div>
          <div>{termsAndConditionsT("contactUs.descriptionTwo")}</div>
          <div>{termsAndConditionsT("contactUs.descriptionThree")}</div>
        </div>
      </div>
    </section>
  );
};

export default TermsAndConditions;
