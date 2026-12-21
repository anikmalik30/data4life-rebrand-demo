
import { defineQuery } from "next-sanity";


export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings"][0]{
    siteName,
    aboutText,
    mainColor,
    logo,
    logoAlt,
    headerNavigation[]{
      label,
      url,
      openInNewTab
    },
    headerCtaLabel,
    headerCtaUrl,
    footerText,
    footerNavigation[]{
      label,
      url,
      openInNewTab
    }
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

    "title": coalesce(
      title[language == $language][0].value,
      title[language == "en"][0].value,
      title[0].value,
      title
    ),

    "slug": slug.current,

    "seoTitle": coalesce(
      seoTitle[language == $language][0].value,
      seoTitle[language == "en"][0].value,
      seoTitle[0].value,
      seoTitle
    ),

    "seoDescription": coalesce(
      seoDescription[language == $language][0].value,
      seoDescription[language == "en"][0].value,
      seoDescription[0].value,
      seoDescription
    ),

    "product": product->{
      _id,

      "name": coalesce(
        name[language == $language][0].value,
        name[language == "en"][0].value,
        name[0].value,
        name
      ),

      "slug": slug.current,

      "description": coalesce(
        description[language == $language][0].value,
        description[language == "en"][0].value,
        description[0].value,
        description
      ),

      image,

      "imageAlt": coalesce(
        imageAlt[language == $language][0].value,
        imageAlt[language == "en"][0].value,
        imageAlt[0].value,
        imageAlt
      ),

      "seoTitle": coalesce(
        seoTitle[language == $language][0].value,
        seoTitle[language == "en"][0].value,
        seoTitle[0].value,
        seoTitle
      ),

      "seoDescription": coalesce(
        seoDescription[language == $language][0].value,
        seoDescription[language == "en"][0].value,
        seoDescription[0].value,
        seoDescription
      )
    },

    sections[]{
      ...,

      _type == "heroSection" => {
        ...,
        "eyebrow": coalesce(eyebrow[language == $language][0].value, eyebrow[language == "en"][0].value, eyebrow[0].value, eyebrow),
        "heading": coalesce(heading[language == $language][0].value, heading[language == "en"][0].value, heading[0].value, heading),
        "description": coalesce(description[language == $language][0].value, description[language == "en"][0].value, description[0].value, description),
        "ctaLabel": coalesce(ctaLabel[language == $language][0].value, ctaLabel[language == "en"][0].value, ctaLabel[0].value, ctaLabel),
        "ctaUrl": coalesce(ctaUrl[language == $language][0].value, ctaUrl[language == "en"][0].value, ctaUrl[0].value, ctaUrl)
      },

      _type == "textImageSection" => {
        ...,
        "heading": coalesce(heading[language == $language][0].value, heading[language == "en"][0].value, heading[0].value, heading),
        "body": coalesce(body[language == $language][0].value, body[language == "en"][0].value, body[0].value, body),
        "imageAlt": coalesce(imageAlt[language == $language][0].value, imageAlt[language == "en"][0].value, imageAlt[0].value, imageAlt)
      },

      _type == "statsSection" => {
        ...,
        "heading": coalesce(heading[language == $language][0].value, heading[language == "en"][0].value, heading[0].value, heading),
        items[]{
          ...,
          "value": coalesce(value[language == $language][0].value, value[language == "en"][0].value, value[0].value, value),
          "label": coalesce(label[language == $language][0].value, label[language == "en"][0].value, label[0].value, label),
          "source": coalesce(source[language == $language][0].value, source[language == "en"][0].value, source[0].value, source)
        }
      },

      _type == "productCardsSection" => {
        ...,
        "heading": coalesce(heading[language == $language][0].value, heading[language == "en"][0].value, heading[0].value, heading),
        products[]->{
          _id,
          "name": coalesce(name[language == $language][0].value, name[language == "en"][0].value, name[0].value, name),
          "slug": slug.current,
          "description": coalesce(description[language == $language][0].value, description[language == "en"][0].value, description[0].value, description),
          image,
          "imageAlt": coalesce(imageAlt[language == $language][0].value, imageAlt[language == "en"][0].value, imageAlt[0].value, imageAlt)
        }
      },

      _type == "ctaSection" => {
        ...,
        "heading": coalesce(heading[language == $language][0].value, heading[language == "en"][0].value, heading[0].value, heading),
        "description": coalesce(description[language == $language][0].value, description[language == "en"][0].value, description[0].value, description),
        "buttonLabel": coalesce(buttonLabel[language == $language][0].value, buttonLabel[language == "en"][0].value, buttonLabel[0].value, buttonLabel),
        "buttonUrl": coalesce(buttonUrl[language == $language][0].value, buttonUrl[language == "en"][0].value, buttonUrl[0].value, buttonUrl),
        "product": product->{
          _id,
          "name": coalesce(name[language == $language][0].value, name[language == "en"][0].value, name[0].value, name),
          "slug": slug.current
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
