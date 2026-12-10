# ESSENTIAL PAGE 20: Utility Pages: Thank You and 404

| Field | Value |
|---|---|
| URL | https://jaguarlandroverspecialist.uk/thank-you/ |
| Meta title (40 chars) | Thank You | Jaguar Land Rover Specialist |
| Meta description (53 chars) | Thank you for your enquiry. We will be in touch soon. |
| H1 | Utility Pages: Thank You and 404 |
| Group | Utility |

---

# Utility Pages: Thank You and 404

> **BUILD NOTE:** three small pages in one file. All are noindex.

## Page A: /thank-you/quote/ (noindex)

**H1: Thanks, We’ve Got Your Enquiry**

We will match your exact engine and contact you during opening hours (Monday to Friday 9am to 6pm, Saturday 11am to 2pm, closed Sunday and bank holidays). Need us sooner? Call [0203 488 4649](tel:02034884649) or WhatsApp [07975 827 396](https://wa.me/447975827396).

While you wait: [how it works](/how-it-works/) · [our prices explained](/pricing/) · [engine rebuild warranty](/engine-warranty/)

## Page B: /thank-you/engine-only/ (noindex)

**H1: Thanks, We’re Checking Price and Availability**

We are checking current price and availability for your engine and will come back to you with the engine, condition, warranty and delivery cost. Please read our [engine-only supply terms](/engine-only-terms/).

## Page C: 404 (noindex)

**H1: Sorry, That Page Isn’t Here**

The page may have moved. Try one of these: [Get a quote](/get-a-quote/) · [All engines](/engines/) · [All models](/models/) · [Contact us](/contact-us/)

---

## SCHEMA (one `<script type="application/ld+json">` in the head)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRepair",
      "@id": "https://jaguarlandroverspecialist.uk/#organization",
      "name": "Jaguar Land Rover Specialist",
      "legalName": "JLR Engine Specialists Ltd",
      "url": "https://jaguarlandroverspecialist.uk/",
      "logo": "https://jaguarlandroverspecialist.uk/images/logo.png",
      "image": "https://jaguarlandroverspecialist.uk/images/workshop-billericay.jpg",
      "description": "Dedicated JLR engine specialists supplying and fitting replacement engines, and rebuilding engines, for Jaguar, Land Rover and Range Rover vehicles across the UK.",
      "telephone": "+442034884649",
      "email": "info@jaguarlandroverspecialist.uk",
      "identifier": {
        "@type": "PropertyValue",
        "name": "Companies House number",
        "value": "16500838"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Unit A5, Windsor Road Commercial Estate",
        "addressLocality": "Ramsden Heath, Billericay",
        "addressRegion": "Essex",
        "postalCode": "CM11 1QE",
        "addressCountry": "GB"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 51.637092,
        "longitude": 0.48083
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "09:00",
          "closes": "18:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Saturday",
          "opens": "11:00",
          "closes": "14:00"
        }
      ],
      "areaServed": {
        "@type": "Country",
        "name": "United Kingdom"
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "sales",
          "telephone": "+442034884649",
          "email": "info@jaguarlandroverspecialist.uk",
          "areaServed": "GB",
          "availableLanguage": "English"
        },
        {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "telephone": "+447975827396",
          "areaServed": "GB",
          "availableLanguage": "English"
        }
      ],
      "sameAs": [
        "https://www.facebook.com/JLREngineSpecialists",
        "https://www.instagram.com/jlr_engine_specialists_ltd",
        "https://www.tiktok.com/@land.rover.engine",
        "https://jlrengines.co.uk/"
      ],
      "knowsAbout": [
        "Jaguar engines",
        "Land Rover engines",
        "Range Rover engines",
        "Engine supply and fitting",
        "Engine rebuilding"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://jaguarlandroverspecialist.uk/#website",
      "url": "https://jaguarlandroverspecialist.uk/",
      "name": "Jaguar Land Rover Specialist",
      "publisher": {
        "@id": "https://jaguarlandroverspecialist.uk/#organization"
      },
      "inLanguage": "en-GB"
    },
    {
      "@type": "WebPage",
      "@id": "https://jaguarlandroverspecialist.uk/thank-you/#webpage",
      "url": "https://jaguarlandroverspecialist.uk/thank-you/",
      "name": "Thank You | Jaguar Land Rover Specialist",
      "description": "Thank you for your enquiry. We will be in touch soon.",
      "isPartOf": {
        "@id": "https://jaguarlandroverspecialist.uk/#website"
      },
      "about": {
        "@id": "https://jaguarlandroverspecialist.uk/#organization"
      },
      "breadcrumb": {
        "@id": "https://jaguarlandroverspecialist.uk/thank-you/#breadcrumb"
      },
      "inLanguage": "en-GB"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://jaguarlandroverspecialist.uk/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Utility Pages: Thank You and 404",
          "item": "https://jaguarlandroverspecialist.uk/thank-you/"
        }
      ],
      "@id": "https://jaguarlandroverspecialist.uk/thank-you/#breadcrumb"
    }
  ]
}
```
