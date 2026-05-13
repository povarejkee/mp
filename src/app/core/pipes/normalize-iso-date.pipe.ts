import { Pipe, PipeTransform } from '@angular/core';

/**
 * Normalizes ISO date strings to ensure proper UTC interpretation.
 *
 * Handles:
 * - YYYY-MM-DD → YYYY-MM-DDTHH:mm:ssZ (adds midnight UTC)
 * - YYYY-MM-DDTHH:mm:ss → YYYY-MM-DDTHH:mm:ssZ (adds Z suffix for UTC)
 */
@Pipe({
  name: 'normalizeIsoDate',
})
export class NormalizeIsoDatePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return value;
    }

    // If the value is just a date (YYYY-MM-DD) without time, append T00:00:00Z to ensure UTC interpretation
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return `${value}T00:00:00Z`;
    }

    // If the value has time but no Z suffix, append Z to ensure UTC interpretation
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(value)) {
      return `${value}Z`;
    }

    return value;
  }
}
