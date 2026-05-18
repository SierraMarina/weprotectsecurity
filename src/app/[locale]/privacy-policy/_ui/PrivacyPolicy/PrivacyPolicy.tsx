import { getTranslations } from "next-intl/server";

const PrivacyPolicy: React.FC = async () => {
  const privacyPolicyT = await getTranslations("privacyPolicy");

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
          <h3>{privacyPolicyT("introduction.title")}</h3>
          <div>{privacyPolicyT("introduction.description")}</div>
        </div>

        {/* Data collection */}
        <div className="flex flex-col">
          <h3>{privacyPolicyT("dataCollection.title")}</h3>
          <div className="mt-6 mb-2">
            {privacyPolicyT("dataCollection.description")}
          </div>
          <ul className="list-disc list-inside space-y-2 translate-x-4">
            <li>{privacyPolicyT("dataCollection.listOne")}</li>
            <li>{privacyPolicyT("dataCollection.listTwo")}</li>
            <li>{privacyPolicyT("dataCollection.listThree")}</li>
          </ul>
        </div>

        {/* Use of data */}
        <div className="flex flex-col">
          <h3>{privacyPolicyT("useOfData.title")}</h3>
          <div className="mt-6 mb-2">
            {privacyPolicyT("useOfData.description")}
          </div>
          <ul className="list-disc list-inside space-y-2 translate-x-4">
            <li>{privacyPolicyT("useOfData.listOne")}</li>
            <li>{privacyPolicyT("useOfData.listTwo")}</li>
            <li>{privacyPolicyT("useOfData.listThree")}</li>
          </ul>
        </div>

        {/* Data protection */}
        <div className="flex flex-col gap-6">
          <h3>{privacyPolicyT("dataProtection.title")}</h3>
          <div>{privacyPolicyT("dataProtection.description")}</div>
        </div>

        {/* Third-party sharing */}
        <div className="flex flex-col">
          <h3>{privacyPolicyT("thirdPartySharing.title")}</h3>
          <div className="mt-6 mb-2">
            {privacyPolicyT("thirdPartySharing.description")}
          </div>
          <ul className="list-disc list-inside space-y-2 translate-x-4">
            <li>{privacyPolicyT("thirdPartySharing.listOne")}</li>
            <li>{privacyPolicyT("thirdPartySharing.listTwo")}</li>
            <li>{privacyPolicyT("thirdPartySharing.listThree")}</li>
          </ul>
        </div>

        {/* Cookies */}
        <div className="flex flex-col gap-6">
          <h3>{privacyPolicyT("cookies.title")}</h3>
          <div>{privacyPolicyT("cookies.description")}</div>
        </div>

        {/* Your rights */}
        <div className="flex flex-col">
          <h3>{privacyPolicyT("yourRights.title")}</h3>
          <div className="mt-6 mb-2">
            {privacyPolicyT("yourRights.description")}
          </div>
          <ul className="list-disc list-inside space-y-2 translate-x-4">
            <li>{privacyPolicyT("yourRights.listOne")}</li>
            <li>{privacyPolicyT("yourRights.listTwo")}</li>
            <li>{privacyPolicyT("yourRights.listThree")}</li>
            <li>{privacyPolicyT("yourRights.listFour")}</li>
            <li>{privacyPolicyT("yourRights.listFive")}</li>
          </ul>
        </div>

        {/* Policy updates */}
        <div className="flex flex-col gap-6">
          <h3>{privacyPolicyT("policyUpdates.title")}</h3>
          <div>{privacyPolicyT("policyUpdates.description")}</div>
        </div>

        {/* Contact us */}
        <div className="flex flex-col">
          <h3>{privacyPolicyT("contactUs.title")}</h3>
          <div className="mt-6">
            {privacyPolicyT("contactUs.descriptionOne")}
          </div>
          <div>{privacyPolicyT("contactUs.descriptionTwo")}</div>
          <div>{privacyPolicyT("contactUs.descriptionThree")}</div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
