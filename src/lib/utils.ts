import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBRL(value: number, withSymbol: boolean = true): string {
  const formatted = value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return withSymbol ? `R$ ${formatted}` : formatted;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

// Formata whatsapp_number (11999999999) para exibição: (11) 99999-9999
export function formatPhoneDisplay(whatsappNumber: string | null | undefined): string {
  if (!whatsappNumber) return '';

  // Remove tudo que não é dígito
  const digits = whatsappNumber.replace(/\D/g, '');

  // Remove 55 do início se presente (código do Brasil)
  const cleaned = digits.startsWith('55') && digits.length > 11 ? digits.slice(2) : digits;

  // Formata: (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  } else if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }

  return whatsappNumber; // Retorna original se não conseguir formatar
}

// Normaliza telefone removendo código do país (55) para comparações
// Exemplo: "5511984971753" -> "11984971753"
export function normalizePhone(phone: string | null | undefined): string {
  if (!phone) return '';

  // Remove tudo que não é dígito
  const digits = phone.replace(/\D/g, '');

  // Se começa com 55 e tem 12-13 dígitos (55 + DDD + número), remove o 55
  if (digits.startsWith('55') && digits.length >= 12) {
    return digits.slice(2);
  }

  return digits;
}
