import { APPLY_FIELDS_MAP, APPLY_FILES } from "@/constants";
import { CreatedAtField } from "@/fields";
import type { CollectionConfig, Field } from "payload";

export const Applications: CollectionConfig = {
  slug: "applications",
  labels: {
    singular: "Sollicitatie",
    plural: "Sollicitaties",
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
      name: "license",
      type: "text",
      label: "Rijbewijs",
      defaultValue: "",
    },
    {
      name: "diplomas",
      type: "text",
      label: "Behaalde diploma's",
      defaultValue: "",
    },
    {
      name: "courses",
      type: "text",
      label: "Behaalde cursussen",
      defaultValue: "",
    },
    ...(APPLY_FILES.map((field) => ({
      name: field.name,
      type: "upload",
      label: field.label,
      relationTo: "media",
      admin: {
        position: "sidebar",
      },
    })) as Field[]),
    ...APPLY_FIELDS_MAP.map((field) => {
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
  ],
};

export default Applications;
