export default function sitemap() {

  const baseUrl =
    "https://trivora.top";

  const routes = [

    "",

    "/contact",

    "/about",

    "/tools/qr-generator",

    "/tools/url-shortener",

    "/tools/password-generator",

    "/tools/json-formatter",

    "/tools/markdown-editor",

    "/tools/color-palette",

    "/tools/base64-encoder",

    "/tools/image-compressor",

    "/tools/meta-tag-generator",

    "/tools/unit-converter",

  ];

  return routes.map(
    (route) => ({

      url:
        `${baseUrl}${route}`,

      lastModified:
        new Date(),

      changeFrequency:
        "weekly",

      priority:
        route === ""
          ? 1
          : 0.8,

    })
  );

}