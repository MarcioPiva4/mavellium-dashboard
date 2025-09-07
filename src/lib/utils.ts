/* eslint-disable @typescript-eslint/no-explicit-any */
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { formSchema as defaultFormSchema } from "@/data/defaultSections"
import { formSchema } from "@/data/tegPro"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function getValidFields(): Set<string> {
  const fields: string[] = [];

  const mergedSchemas = [...defaultFormSchema, ...formSchema];

  mergedSchemas.forEach((section) => {
    section.fields.forEach((f) => fields.push(f.name));
  });

  return new Set(fields);
}

export function sanitizeData(data: Record<string, any>) {
  const validFields = getValidFields();
  const sanitized: Record<string, any> = {};

  Object.entries(data).forEach(([key, value]) => {
    if (validFields.has(key)) {
      sanitized[key] = value;
    }
  });

  return sanitized;
}
