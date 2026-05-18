import { QUOTE_FIELDS_MAP } from "@/constants";
import { CreatedAtField } from "@/fields";
import type { CollectionConfig, Field } from "payload";

export const QuoteRequests: CollectionConfig = {
  slug: "quote-requests",
  labels: {
    singular: "Offerte aanvraag",
    plural: "Offerte aanvragen",
  },
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "lastName",
    defaultColumns: ["firstName", "lastName", "email"],
    group: "Formulieren",
  },
  fields: [
    CreatedAtField({
      label: "Datum van de aanvraag",
    }),
    {
      name: "services",
      type: "text",
      label: "Diensten",
      defaultValue: "",
    },
    ...QUOTE_FIELDS_MAP.map((field) => {
      const fieldConfig = {
        name: field.name,
        type:
          field.type === "textarea" || field.type === "time"
            ? "text"
            : field.type,
        label: field.label,
        ...(field.type !== "date" && {
          defaultValue: field.type === "number" ? 0 : "",
        }),
      };

      if (field.type === "date") {
        return {
          ...fieldConfig,
          admin: {
            date: {
              pickerAppearance: "dayOnly",
              displayFormat: "dd-MM-yyyy",
            },
          },
        } as Field;
      }

      return fieldConfig as Field;
    }),
    {
      name: "contactPreference",
      type: "text",
      label: "Contactvoorkeur",
      defaultValue: "",
    },
  ],
};

export default QuoteRequests;
