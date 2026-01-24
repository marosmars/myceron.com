import { LOCALES } from "@/i18n/intl";

import HomePage from "./home";

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.map((lcl) => {
    return { locale: lcl };
  });
}

export default function Page() {
  return <HomePage />;
}
