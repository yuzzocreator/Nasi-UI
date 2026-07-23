import * as Babel from "@babel/standalone";
import * as React from "react";
import { UI, type UIComponents } from "./ui";

export function compilePreview(code: string): React.ComponentType {
  const normalized = code
    .replace(/export\s+default\s+function\s+Preview/, "function Preview")
    .replace(/export\s+default\s+Preview/, "Preview")
    .trim();

  const wrapped = `
    ${normalized}
    return Preview;
  `;

  const transformed = Babel.transform(wrapped, {
    presets: ["react"],
    filename: "preview.tsx",
  }).code;

  if (!transformed) {
    throw new Error("Failed to transform preview code.");
  }

  const factory = new Function("React", "UI", transformed) as (
    react: typeof React,
    ui: UIComponents,
  ) => React.ComponentType;

  return factory(React, UI);
}
