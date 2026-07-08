import type { ReactNode } from "react";
import { SetHtmlLang } from "@/components/SetHtmlLang";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SetHtmlLang lang="en" />
      {children}
    </>
  );
}
