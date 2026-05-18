"use client";

import { QUOTE_API, QUOTE_FIELDS_MAP, SERVICES_API } from "@/constants";
import type { Service } from "@/payload-types";
import type { LocaleOption } from "@/types";
import { request } from "@/utils";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const QuoteForm: React.FC = () => {
  const [services, setServices] = useState<Service[] | null>([]);
  const [inputData, setInputData] = useState<Record<string, string>>({});
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const locale = useLocale() as LocaleOption;
  const errorsT = useTranslations("errors");
  const quoteFormT = useTranslations("quote.form");

  // Handle service selection of up to 2 services
  const handleServiceSelection = (selectedService: string) => {
    if (selectedServices.includes(selectedService)) {
      setSelectedServices(
        selectedServices.filter((s) => s !== selectedService),
      );
    } else if (selectedServices.length < 2) {
      setSelectedServices([...selectedServices, selectedService]);
    }

    setInputData((prev) => ({
      ...prev,
      services: selectedServices.join(", "),
    }));
  };

  // Handle form field updates
  const updateFormData = (field: string, value: string) => {
    setInputData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Validate the form for all fields and constraints
  const isFormValid = () => {
    if (selectedServices.length === 0) {
      return false;
    }

    for (const field of QUOTE_FIELDS_MAP) {
      const value = inputData[field.name] || "";

      if (field.type === "date" && !value) {
        return false;
      }

      if (
        field.type === "number" &&
        (isNaN(Number(value)) || Number(value) < 0)
      ) {
        return false;
      }

      if (value.trim() === "" || value.length > 1000) {
        return false;
      }
    }

    const contactPreference = inputData["contactPreference"] || "";

    if (contactPreference.trim() === "" || contactPreference.length > 1000) {
      return false;
    }

    return true;
  };

  // Reset the form state
  const resetForm = () => {
    setSelectedServices([]);
    setInputData({});
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("services", selectedServices.join(", "));

    for (const field of QUOTE_FIELDS_MAP) {
      formData.append(field.name, inputData[field.name] || "");
    }

    formData.append("contactPreference", inputData.contactPreference || "");
    request("POST", QUOTE_API, locale, {
      body: formData,
      bodyType: "formData",
      successToast: quoteFormT("submitted"),
      defaultErrorMessage: errorsT("defaultError"),
      callback: () => {
        resetForm();
      },
    });
  };

  useEffect(() => {
    const fetchServices = async () => {
      request("GET", SERVICES_API, locale, {
        defaultErrorMessage: errorsT("defaultError"),
        setData: setServices,
      });
    };

    fetchServices();
  }, [errorsT, locale]);

  return (
    <form
      className={`
        w-11/12 max-w-200 mx-auto py-12 whitespace-nowrap overflow-hidden
        md:py-20
      `}
      onSubmit={handleSubmit}
    >
      {/* Services */}
      <div>
        <label className="text-small font-medium">
          {quoteFormT("services.label")}
        </label>

        {/* Horizontal line */}
        <hr className="h-0.5 my-1 text-gray-300" />

        {/* Service options */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {services?.map((service, index) => (
            <div
              className={`
                flex items-center gap-6 mt-1
              `}
              key={index}
            >
              {/* Info button */}
              <div className="relative group">
                <button
                  type="button"
                  className={`
                    px-3 py-1 text-small italic text-white transition
                    rounded-full bg-primary-beige hover:bg-primary-dark
                  `}
                  aria-label="More information"
                >
                  i
                </button>
                <div
                  className={`
                    absolute z-10 hidden w-64 p-3
                    text-small text-gray-700 bg-white
                    border border-gray-300 rounded-md shadow-lg 
                    whitespace-normal group-hover:block
                  `}
                >
                  {service.shortDescription}
                </div>
              </div>

              {/* Checkbox */}
              <label className="inline-flex items-center gap-4">
                <input
                  type="checkbox"
                  className="w-5 h-5"
                  checked={selectedServices.includes(service.title || "")}
                  onChange={() => {
                    handleServiceSelection(service.title || "");
                  }}
                />
                <span className="text-small">{service.title || ""}</span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal line */}
      <hr className="h-0.5 mt-5 mb-8 text-gray-300" />

      {/* Fields */}
      {QUOTE_FIELDS_MAP.map((field, index) => (
        <div className="flex flex-col mt-6" key={index}>
          <label className="text-small font-medium">
            {quoteFormT(`${field.name}.label`)}
          </label>
          {field.type === "textarea" ? (
            <textarea
              className="w-full mt-2 p-2 border border-gray-300 rounded-md"
              rows={4}
              value={inputData[field.name] || ""}
              onChange={(e) => updateFormData(field.name, e.target.value)}
            />
          ) : (
            <input
              className="w-full p-2 mt-2 border border-gray-300 rounded-md"
              type={field.type}
              value={inputData[field.name] || ""}
              onChange={(e) => updateFormData(field.name, e.target.value)}
            />
          )}
        </div>
      ))}

      {/* Contact preference */}
      <div className="flex flex-col py-8">
        <label className="text-small font-medium">
          {quoteFormT("contactPreference.label")}
        </label>

        {/* Contact preference options */}
        <div className="max-w-96 mt-2 grid grid-cols-3 gap-2">
          {["call", "email", "whatsApp"].map((preference, index) => (
            <div className="flex items-center gap-2" key={index}>
              <label className="inline-flex items-center gap-2">
                <input
                  className="w-5 h-5"
                  type="radio"
                  checked={
                    inputData["contactPreference"] ===
                    quoteFormT(`contactPreference.${preference}`)
                  }
                  onChange={() =>
                    updateFormData(
                      "contactPreference",
                      quoteFormT(`contactPreference.${preference}`),
                    )
                  }
                />
                <span className="text-small">
                  {quoteFormT(`contactPreference.${preference}`)}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className={`
          px-6 py-2 text-white font-semibold rounded-md
          transition-opacity duration-200
          ${isFormValid() ? "bg-primary-blue hover:opacity-0.8" : "bg-gray-400"}
        `}
        disabled={!isFormValid()}
      >
        {quoteFormT("submit")}
      </button>
      <p className="mt-4 text-small">{quoteFormT("required")}</p>
    </form>
  );
};

export default QuoteForm;
