import { Language } from '../types';
import { en } from './en';
import { ta } from './ta';
import { TranslationDictionary } from './types';

export const DICTIONARIES: Record<Language, TranslationDictionary> = {
  en,
  ta,
};

export type { TranslationDictionary };
