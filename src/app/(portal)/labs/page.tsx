import { Suspense } from "react";
import LabsCatalogClient from "@/features/labs/components/LabsCatalogClient";

export default function LabsPage() {
  return (
    <Suspense
      fallback={<div className="pt-48 text-center">Loading library...</div>}
    >
      <LabsCatalogClient />
    </Suspense>
  );
}
