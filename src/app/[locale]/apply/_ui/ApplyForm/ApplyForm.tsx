"use client";

import { APPLY_API, APPLY_FIELDS_MAP, APPLY_FILES } from "@/constants";
import { request } from "@/utils";
import { LocaleOption } from "@/types";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

const ApplyForm: React.FC = () => {
  const [inputData, setInputData] = useState<Record<string, string>>({});
  const [selectedDiplomas, setSelectedDiplomas] = useState<string[]>([]);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<
    Record<string, File | null>
  >(
    APPLY_FILES.reduce(
      (acc, field) => {
        acc[field.name] = null;

        return acc;
      },
      {} as Record<string, File | null>,
    ),
  );
  const locale = useLocale() as LocaleOption;
  const applyFormT = useTranslations("apply.form");
  const errorsT = useTranslations("errors");

  // Handle diploma selection
  const handleDiplomaSelection = (selectedService: string) => {
    if (selectedDiplomas.includes(selectedService)) {
      setSelectedDiplomas(
        selectedDiplomas.filter((s) => s !== selectedService),
      );
    } else {
      setSelectedDiplomas([...selectedDiplomas, selectedService]);
    }

    setInputData((prev) => ({
      ...prev,
      diplomas: selectedDiplomas.join(", "),
    }));
  };

  // Handle course selection
  const handleCourseSelection = (selectedCourse: string) => {
    if (selectedCourses.includes(selectedCourse)) {
      setSelectedCourses(selectedCourses.filter((s) => s !== selectedCourse));
    } else {
      setSelectedCourses([...selectedCourses, selectedCourse]);
    }

    setInputData((prev) => ({
      ...prev,
      courses: selectedCourses.join(", "),
    }));
  };

  // Handle form field updates
  const updateFormData = (field: string, value: string) => {
    setInputData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle file uploads
  const handleFileChange = (fieldName: string, file: File | null) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [fieldName]: file,
    }));
  };

  // Validate the form for all fields and constraints
  const isFormValid = () => {
    const license = inputData["license"] || "";

    if (license.trim() === "" || license.length > 1000) {
      return false;
    }

    for (const field of APPLY_FIELDS_MAP) {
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

    return true;
  };

  // Reset the form state
  const resetForm = () => {
    setSelectedDiplomas([]);
    setSelectedCourses([]);
    setInputData({});
    setUploadedFiles(
      APPLY_FILES.reduce(
        (acc, field) => {
          acc[field.name] = null;
          return acc;
        },
        {} as Record<string, File | null>,
      ),
    );
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Prepare form data with files included
      const formData = new FormData();

      formData.append("license", inputData.license || "");
      formData.append("diplomas", selectedDiplomas.join(", "));
      formData.append("courses", selectedCourses.join(", "));

      Object.entries(uploadedFiles).forEach(([fieldName, file]) => {
        if (file) {
          formData.append(fieldName, file);
        }
      });

      for (const field of APPLY_FIELDS_MAP) {
        formData.append(field.name, inputData[field.name] || "");
      }

      request("POST", APPLY_API, locale, {
        body: formData,
        bodyType: "formData",
        successToast: applyFormT("submitted"),
        defaultErrorMessage: errorsT("defaultError"),
        callback: () => {
          resetForm();
        },
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Application submission failed. Please try again.");
    }
  };

  return (
    <form
      className={`
        w-5/6 max-w-200 mx-auto py-12 md:py-20
      `}
      onSubmit={handleSubmit}
    >
      {/* License */}
      <div>
        <label className="text-small font-medium">
          {applyFormT("license.label")}
        </label>

        {/* Horizontal line */}
        <hr className="h-0.5 my-1 text-gray-300" />

        {/* License options */}
        <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
          {["a", "b", "ab", "none"].map((license, index) => (
            <div className="flex items-center gap-2 mt-2" key={index}>
              <label className="inline-flex items-center gap-2">
                <input
                  className="w-5 h-5"
                  type="radio"
                  checked={
                    inputData["license"] === applyFormT(`license.${license}`)
                  }
                  onChange={() =>
                    updateFormData("license", applyFormT(`license.${license}`))
                  }
                />
                <span className="text-small">
                  {applyFormT(`license.${license}`)}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Diplomas */}
      <div className="mt-8">
        <label className="text-small font-medium">
          {applyFormT("diplomas.label")}
        </label>

        {/* Horizontal line */}
        <hr className="h-0.5 my-1 text-gray-300" />

        {/* Diploma options */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {["2", "3", "4", "care", "store", "stadium"].map((diploma, index) => (
            <div className="flex items-center gap-6 mt-1" key={index}>
              <label className="inline-flex items-center gap-4">
                <input
                  type="checkbox"
                  className="w-5 h-5"
                  checked={selectedDiplomas.includes(
                    applyFormT(`diplomas.${diploma}`),
                  )}
                  onChange={() => {
                    handleDiplomaSelection(applyFormT(`diplomas.${diploma}`));
                  }}
                />
                <span className="text-small">
                  {applyFormT(`diplomas.${diploma}`)}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Courses */}
      <div className="mt-8">
        <label className="text-small font-medium">
          {applyFormT("courses.label")}
        </label>

        {/* Horizontal line */}
        <hr className="h-0.5 my-1 text-gray-300" />

        {/* Course options */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {["vca", "bhv", "ehbo", "isps", "opd", "cpo", "hpmi"].map(
            (course, index) => (
              <div className="flex items-center gap-6 mt-1" key={index}>
                <label className="inline-flex items-center gap-4">
                  <input
                    type="checkbox"
                    className="w-5 h-5"
                    checked={selectedCourses.includes(
                      applyFormT(`courses.${course}`),
                    )}
                    onChange={() => {
                      handleCourseSelection(applyFormT(`courses.${course}`));
                    }}
                  />
                  <span className="text-small">
                    {applyFormT(`courses.${course}`)}
                  </span>
                </label>
              </div>
            ),
          )}
        </div>
      </div>

      {/* Horizontal line */}
      <hr className="h-0.5 mt-5 mb-8 text-gray-300" />

      {/* File Uploads */}
      {APPLY_FILES.map((field) => (
        <div className="max-w-72 my-3" key={field.name}>
          <label className="text-small">
            {applyFormT(`${field.name}.label`)}
          </label>
          <input
            className="text-small mt-2 w-full p-2 border border-gray-300 rounded-md"
            type="file"
            onChange={(e) =>
              handleFileChange(field.name, e.target.files?.[0] || null)
            }
          />
        </div>
      ))}

      {/* Fields */}
      {APPLY_FIELDS_MAP.map((field, index) => (
        <div className="flex flex-col mt-6" key={index}>
          <label className="text-small font-medium">
            {applyFormT(`${field.name}.label`)}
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

      {/* Submit button */}
      <button
        className={`
          px-6 py-2 mt-8 text-white font-semibold rounded-md
          transition-opacity duration-200
          ${isFormValid() ? "bg-primary-blue hover:opacity-0.8" : "bg-gray-400"}
        `}
        type="submit"
        disabled={!isFormValid()}
      >
        {applyFormT("submit")}
      </button>
      <p className="mt-4 text-small">{applyFormT("required")}</p>
    </form>
  );
};

export default ApplyForm;
