import type { CreateRequestPayload } from '@/services/requestService';
import type { UrgencyLevel } from '@/domain/types';

export interface RequestFormValues {
  categorySlug: string;
  title: string;
  description: string;
  city: string;
  location: string;
  urgency: UrgencyLevel;
  preferredDate: string;
  estimatedBudget: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

export function validateRequestForm(values: RequestFormValues): string | null {
  if (!values.categorySlug.trim()) return 'Selecciona una categoría.';
  if (values.categorySlug.trim().length > 80) return 'La categoría no es válida.';
  if (!values.title.trim() || !values.description.trim()) return 'Escribe el título y la descripción.';
  if (values.title.trim().length > 160 || values.description.trim().length > 5000) return 'El título o la descripción excede el límite permitido.';
  if (!values.city.trim()) return 'Indica la ciudad.';
  if (values.city.trim().length > 100) return 'La ciudad excede el límite permitido.';
  if (!values.location.trim()) return 'Indica la dirección privada del servicio.';
  if (values.location.trim().length > 255) return 'La dirección excede el límite permitido.';
  if (!['low', 'medium', 'high'].includes(values.urgency)) return 'Selecciona una urgencia.';
  const budget = Number(values.estimatedBudget);
  if (!Number.isFinite(budget) || budget <= 0 || budget > 1_000_000) return 'Indica un presupuesto mayor a cero y no superior a USD 1.000.000.';
  if (!values.contactName.trim()) return 'Indica tu nombre de contacto.';
  if (values.contactName.trim().length > 100) return 'El nombre de contacto excede el límite permitido.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contactEmail.trim())) return 'Indica un correo válido.';
  if (values.contactEmail.trim().length > 254) return 'El correo excede el límite permitido.';
  if (values.contactPhone.replace(/\D/g, '').length < 7) return 'Indica un teléfono válido.';
  if (values.contactPhone.trim().length > 40) return 'El teléfono excede el límite permitido.';
  if (values.preferredDate && (!Number.isFinite(new Date(`${values.preferredDate}T12:00:00`).getTime()) || new Date(`${values.preferredDate}T12:00:00`).getTime() <= Date.now() - 86400000)) return 'Indica una fecha preferida válida o deja el campo vacío.';
  return null;
}

export function toRequestPayload(values: RequestFormValues): CreateRequestPayload {
  return {
    visibility: 'marketplace', categorySlug: values.categorySlug.trim(), title: values.title.trim(),
    description: values.description.trim(), city: values.city.trim(), location: values.location.trim(),
    urgency: values.urgency, estimatedBudget: Number(values.estimatedBudget),
    contactName: values.contactName.trim(), contactEmail: values.contactEmail.trim(),
    contactPhone: values.contactPhone.trim(),
    ...(values.preferredDate ? { preferredDate: new Date(`${values.preferredDate}T12:00:00`).toISOString() } : {}),
  };
}
