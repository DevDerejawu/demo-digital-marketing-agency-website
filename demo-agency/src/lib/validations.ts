import type { ValidationType } from "../types/form";
interface ValidationRule {
  pattern?: {
    value: RegExp;
    message: string;
  };
  minLength?: {
    value: number;
    message: string;
  };
  maxLength?: {
    value: number;
    message: string;
  };
  validate?: (value: any) => boolean | string;
}

export function getValidationRules(
  type: ValidationType,
  language: "en" | "am",
): ValidationRule | null {
  const isAmharic = language === "am";

  switch (type) {
    case "email":
      return {
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: isAmharic
            ? "እባክዎ ትክክለኛ ኢሜይል አድራሻ ያስገቡ"
            : "Please enter a valid email address",
        },
      };

    case "date":
      return {
        pattern: {
          value: /^\d{4}-\d{2}-\d{2}$/,
          message: isAmharic
            ? "እባክዎ ትክክለኛ ቀን ያስገቡ (YYYY-MM-DD)"
            : "Please enter a valid date (YYYY-MM-DD)",
        },
      };

    case "phone-ethiopia":
      return {
        pattern: {
          value: /^(09|07|\+2519|\+2517)\d{8}$/,
          message: isAmharic
            ? "እባክዎ ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (09, 07, +2519, +2517)"
            : "Please enter a valid Ethiopian phone number (09, 07, +2519, +2517)",
        },
      };

    case "phone-international":
      return {
        pattern: {
          value: /^\+?[1-9]\d{1,14}$/,
          message: isAmharic
            ? "እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ"
            : "Please enter a valid phone number",
        },
      };

    case "number-only":
      return {
        pattern: {
          value: /^\d+$/,
          message: isAmharic
            ? "እባክዎ ቁጥሮችን ብቻ ያስገቡ"
            : "Please enter numbers only",
        },
      };

    case "text-only":
      return {
        pattern: {
          value: /^[A-Za-z\s]+$/,
          message: isAmharic
            ? "እባክዎ ፊደላትን ብቻ ያስገቡ"
            : "Please enter letters only",
        },
      };

    case "url":
      return {
        pattern: {
          value:
            /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
          message: isAmharic
            ? "እባክዎ ትክክለኛ URL ያስገቡ"
            : "Please enter a valid URL",
        },
      };

    case "no-spaces":
      return {
        validate: (value: string) =>
          !/\s/.test(value) ||
          (isAmharic ? "ክፍተቶች አይፈቀዱም" : "Spaces are not allowed"),
      };

    case "min-length-2":
      return {
        minLength: {
          value: 2,
          message: isAmharic
            ? "ቢያንስ 2 ፊደላት ያስገቡ"
            : "Minimum 2 characters required",
        },
      };

    case "min-length-5":
      return {
        minLength: {
          value: 5,
          message: isAmharic
            ? "ቢያንስ 5 ፊደላት ያስገቡ"
            : "Minimum 5 characters required",
        },
      };

    case "min-length-10":
      return {
        minLength: {
          value: 10,
          message: isAmharic
            ? "ቢያንስ 10 ፊደላት ያስገቡ"
            : "Minimum 10 characters required",
        },
      };

    case "max-length-50":
      return {
        maxLength: {
          value: 50,
          message: isAmharic
            ? "ከፍተኛ 50 ፊደላት ይፈቀዳሉ"
            : "Maximum 50 characters allowed",
        },
      };

    case "max-length-100":
      return {
        maxLength: {
          value: 100,
          message: isAmharic
            ? "ከፍተኛ 100 ፊደላት ይፈቀዳሉ"
            : "Maximum 100 characters allowed",
        },
      };

    case "max-length-500":
      return {
        maxLength: {
          value: 500,
          message: isAmharic
            ? "ከፍተኛ 500 ፊደላት ይፈቀዳሉ"
            : "Maximum 500 characters allowed",
        },
      };

    default:
      return null;
  }
}

