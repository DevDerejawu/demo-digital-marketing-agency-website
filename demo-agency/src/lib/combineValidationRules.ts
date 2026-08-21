import type { RegisterOptions } from "react-hook-form";
import type { ValidationType } from "../types/form";
import { getValidationRules } from "./validations";

export function combineValidationRules(
  types: ValidationType[],
  language: "en" | "am"
): RegisterOptions {
  // Initialize the combined rules configuration object
  const combinedRules: RegisterOptions & { validate: Record<string, any> } = {
    validate: {},
  };

  types.forEach((type, index) => {
    const rule = getValidationRules(type, language);
    if (!rule) return;

    // 1. Handle string/regex patterns via custom validation functions to avoid overwriting rules
    if (rule.pattern) {
      combinedRules.validate[`pattern_${index}`] = (value: any) => {
        if (!value) return true; // Leave empty checking to a explicit "required" validator
        return rule.pattern!.value.test(value) || rule.pattern!.message;
      };
    }

    // 2. Handle structural minLength validation
    if (rule.minLength) {
      combinedRules.validate[`minLength_${index}`] = (value: any) => {
        if (!value) return true;
        return value.length >= rule.minLength!.value || rule.minLength!.message;
      };
    }

    // 3. Handle structural maxLength validation
    if (rule.maxLength) {
      combinedRules.validate[`maxLength_${index}`] = (value: any) => {
        if (!value) return true;
        return value.length <= rule.maxLength!.value || rule.maxLength!.message;
      };
    }

    // 4. Handle pre-existing structural function validations
    if (rule.validate) {
      combinedRules.validate[`custom_${index}`] = rule.validate;
    }
  });

  return combinedRules;
}
