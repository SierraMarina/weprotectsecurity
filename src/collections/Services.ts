import { RichTextField, SlugField } from "@/fields";
import type { CollectionConfig } from "payload";

export const Services: CollectionConfig = {
  slug: "services",
  labels: {
    singular: "Dienst",
    plural: "Diensten",
  },
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "createdAt"],
    group: "Algemeen",
  },
  fields: [
    {
      name: "icon",
      type: "upload",
      label: "Icoon",
      relationTo: "media",
    },
    {
      name: "image",
      type: "upload",
      label: "Afbeelding",
      relationTo: "media",
    },
    {
      name: "title",
      type: "text",
      label: "Titel",
      defaultValue: "",
      localized: true,
    },
    SlugField({
      generatedFrom: "title",
    }),
    {
      name: "shortDescription",
      type: "text",
      label: "Korte beschrijving",
      defaultValue: "",
      localized: true,
    },
    RichTextField({
      name: "longDescription",
      label: "Lange beschrijving",
    }),
  ],
};

export default Services;
