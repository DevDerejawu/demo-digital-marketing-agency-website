import {type LocaleString } from './locale';
export type FormFieldType = 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'select' | 'checkbox' | 'date';
export type FormFieldWidth = 'full' | 'half';
export type ValidationType = 
  | 'email'
  | 'phone-ethiopia'
  | 'phone-international'
  | 'number-only'
  | 'text-only'
  | 'uppercase'
  | 'lowercase'
  | 'capitalize-first'
  | 'url'
  | 'date'
  | 'no-spaces'
  | 'min-length-2'
  | 'min-length-5'
  | 'min-length-10'
  | 'max-length-50'
  | 'max-length-100'
  | 'max-length-500';

export type FormField = {
  _key: string;
  fieldName: string;
  label: LocaleString;
  placeholder?: LocaleString;
  fieldType: FormFieldType;
  options?: LocaleString[];
  required: boolean;
  width: FormFieldWidth;
  helpText?: LocaleString;
  validations?: ValidationType[];  
};

