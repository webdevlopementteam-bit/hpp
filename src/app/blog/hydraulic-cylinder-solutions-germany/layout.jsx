const PATH = "/blog/hydraulic-cylinder-solutions-germany";
const TITLE =
  "Best Hydraulic Cylinders for Industrial Machinery in Germany | HPP";
const DESCRIPTION =
  "Source high-quality hydraulic cylinders for industrial machinery from HPP. Explore customized designs, reliable solutions and export support. Contact us today!";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Hydraulic Cylinders for Industrial Machinery in Germany",
    "Best Hydraulic Cylinder Manufacturers in Germany",
    "Hydraulic Cylinder Exporter in Germany",
  ],
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    type: "article",
  },
};

export default function BlogPostLayout({ children }) {
  return children;
}
