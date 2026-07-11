import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import GeneratorForm from "../components/generator/GeneratorForm";
import OutputCard from "../components/generator/OutputCard";

import type { BusinessResponse } from "../types/business";

export default function Generator() {

  const [result, setResult] =
    useState<BusinessResponse | null>(null);

  return (
    <DashboardLayout>

      <h1 className="mb-8 text-4xl font-bold">
        AI Business Generator
      </h1>

      <GeneratorForm onResult={setResult} />

      {result && (
        <OutputCard result={result} />
      )}

    </DashboardLayout>
  );
}