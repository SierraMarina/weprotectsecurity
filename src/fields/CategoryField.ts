import type { Field } from "payload";

export const CategoryField: Field = {
  name: "category",
  type: "select",
  label: "Category",
  defaultValue: "general",
  options: [
    { label: "General", value: "general" },
    { label: "Security Tips", value: "security-tips" },
    { label: "Industry News", value: "industry-news" },
    { label: "Company Updates", value: "company-updates" },
  ],
};
