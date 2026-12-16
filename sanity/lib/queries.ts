
import { defineQuery } from "next-sanity";

export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings"][0]{
    siteName,
    aboutText,
    mainColor,
    logo
  }
`);

export const productQuery = defineQuery(`
  *[_type == "product" && slug.current == $slug][0]{
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    imageAlt,
    seoTitle,
    seoDescription
  }
`);

export const pagesQuery = defineQuery(`
  *[_type == "page"]{
    _id,
    title,
    "slug": slug.current,
    seoTitle,
    seoDescription
  }
`);

export const pageQuery = defineQuery(`
  *[_type == "page" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    seoTitle,
    seoDescription,
    "product": product->{
      _id,
      name,
      "slug": slug.current,
      description,
      image,
      imageAlt,
      seoTitle,
      seoDescription
    },
    sections[]{
      ...,
      _type == "productCardsSection" => {
        ...,
        products[]->{
          _id,
          name,
          "slug": slug.current,
          description,
          image,
          imageAlt,
          seoTitle,
          seoDescription
        }
      }
    }
  }
`);

export const redirectsQuery = defineQuery(`
  *[_type == "redirect" && defined(source) && defined(destination)]{
    source,
    destination,
    permanent
  }
`);
