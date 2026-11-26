import type { ReactNode } from "react";
import IeltsNavigation from "@/Components/ielts/IeltsNavigation";

export default function IeltsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-7xl gap-6 px-4 py-8 md:grid-cols-[minmax(0,1fr)_12rem] md:py-12">
      <div className="md:col-start-2 md:row-start-1">
        <IeltsNavigation />
      </div>
      <div className="min-w-0 md:col-start-1 md:row-start-1">
        {children}
        <h2>In development...</h2>
        <p className="bg-amber-400 rounded-md inline-block">
          There will be exercises and AI-powered tools to help you achieve your best IELTS score.
        </p>
      </div>
    </div>
  );
}
