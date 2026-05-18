import { authenticated } from "@/access";
import {
  CategoryField,
  CreatedAtField,
  RichTextField,
  SlugField,
} from "@/fields";
import { getMetaFields } from "@/utils";
import type { CollectionConfig } from "payload";

export const BlogPosts: CollectionConfig = {
  slug: "blog-posts",
  labels: {
    singular: "Blog post",
    plural: "Blog posts",
  },
  access: {
    create: authenticated,
    read: () => true,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "createdAt", "category"],
    group: "Algemeen",
  },
  fields: [
    CategoryField,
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
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            {
              name: "image",
              type: "upload",
              label: "Afbeelding",
              relationTo: "media",
            },
            RichTextField({
              name: "content",
              label: "Inhoud",
            }),
          ],
        },
        {
          name: "meta",
          label: "SEO",
          fields: getMetaFields(),
        },
      ],
    },
    CreatedAtField({
      label: "Datum",
    }),
    {
      name: "minRead",
      type: "number",
      label: "Leestijd (minuten)",
      defaultValue: 5,
    },
  ],
};

export default BlogPosts;
