import { AbstractControl, ValidationErrors } from '@angular/forms';

export function positiveNumberValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = Number(control.value);
  if (isNaN(value) || value <= 0) {
    return { positiveNumber: true };
  }
  return null;
}

export function stockValidator(stock: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = Number(control.value);
    if (value > stock) {
      return { exceedsStock: { max: stock, actual: value } };
    }
    return null;
  };
}
