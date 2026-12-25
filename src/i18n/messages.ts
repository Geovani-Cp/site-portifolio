import type { Locale } from './config';
import { en } from './en';
import { ptBR } from './pt-BR';

export const messages: Record<Locale, typeof ptBR> = { 'pt-BR': ptBR, en };
