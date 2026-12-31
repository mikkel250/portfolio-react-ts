import {
  TbBrandNextjs,
  TbBrandReact,
  TbBrandTailwind,
  TbBrandTypescript,
  TbBrandJavascript,
  TbBrandAngular,
  TbBrandNodejs,
  TbBrandFirebase,
  TbShoppingCart,
  TbDatabase,
} from "react-icons/tb";
import { SiDotnet, SiJekyll } from "react-icons/si";

export const stack = {
  nextjs: {
    name: "Next.js",
    id: "nextjs",
    icon: <TbBrandNextjs className="h-5 w-5 stroke-1" />,
  },
  tailwindcss: {
    name: "Tailwind CSS",
    id: "tailwindcss",
    icon: <TbBrandTailwind className="h-5 w-5 stroke-1" />,
  },
  typescript: {
    name: "Typescript",
    id: "typescript",
    icon: <TbBrandTypescript className="h-5 w-5 stroke-1" />,
  },
  react: {
    name: "React",
    id: "react",
    icon: <TbBrandReact className="h-5 w-5 stroke-1" />,
  },
  javascript: {
    name: "JavaScript",
    id: "javascript",
    icon: <TbBrandJavascript className="h-5 w-5 stroke-1" />,
  },
  shopify: {
    name: "Shopify",
    id: "shopify",
    icon: <TbShoppingCart className="h-5 w-5 stroke-1" />,
  },
  aspnet: {
    name: "ASP.NET Razor Pages",
    id: "aspnet",
    icon: <SiDotnet className="h-5 w-5" />,
  },
  jekyll: {
    name: "Jekyll",
    id: "jekyll",
    icon: <SiJekyll className="h-5 w-5" />,
  },
  angular: {
    name: "Angular",
    id: "angular",
    icon: <TbBrandAngular className="h-5 w-5 stroke-1" />,
  },
  nodejs: {
    name: "Node.js",
    id: "nodejs",
    icon: <TbBrandNodejs className="h-5 w-5 stroke-1" />,
  },
  firebase: {
    name: "Firebase",
    id: "firebase",
    icon: <TbBrandFirebase className="h-5 w-5 stroke-1" />,
  },
  postgresql: {
    name: "PostgreSQL",
    id: "postgresql",
    icon: <TbDatabase className="h-5 w-5 stroke-1" />,
  },
};