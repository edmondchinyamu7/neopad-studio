const BASE_URL = "https://neopad-studio.vercel.app";

const publicRoutes = [
  "",
  "/about",
  "/services",
  "/projects",
  "/contact",
  "/consultation",
  "/event",
  "/blog",
  "/wdd",
  "/sdd",
  "/md",
  "/ad",
  "/cpd",
  "/ud",
];

export default function sitemap() {
  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/services" || route === "/projects" ? 0.9 : 0.7,
  }));
}
