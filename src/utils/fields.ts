import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from "@payloadcms/plugin-seo/fields";
import type { Field } from "payload";

export const getMetaFields = ({
  hiddenFields = [],
  relationTo = "media",
}: {
  hiddenFields?: string[];
  relationTo?: string;
} = {}): Field[] => {
  const overviewField = OverviewField({
    titlePath: "meta.title",
    descriptionPath: "meta.description",
    imagePath: "meta.image",
  });
  const titleField = MetaTitleField({});
  const descriptionField = MetaDescriptionField({});
  const imageField = MetaImageField({
    relationTo: relationTo,
  });
  const previewField = PreviewField({
    titlePath: "meta.title",
    descriptionPath: "meta.description",
  });

  return [
    {
      ...overviewField,
      admin: {
        ...(overviewField.admin || {}),
        ...(hiddenFields.includes("overview") ? { hidden: true } : {}),
      },
    } as Field,
    {
      ...titleField,
      admin: {
        ...(titleField.admin || {}),
        ...(hiddenFields.includes("title") ? { hidden: true } : {}),
      },
    } as Field,
    {
      ...descriptionField,
      admin: {
        ...(descriptionField.admin || {}),
        ...(hiddenFields.includes("description") ? { hidden: true } : {}),
      },
    } as Field,
    {
      ...imageField,
      admin: {
        ...(imageField.admin || {}),
        ...(hiddenFields.includes("image") ? { hidden: true } : {}),
      },
    } as Field,
    {
      ...previewField,
      admin: {
        ...(previewField.admin || {}),
        ...(hiddenFields.includes("preview") ? { hidden: true } : {}),
      },
    } as Field,
  ];
};
