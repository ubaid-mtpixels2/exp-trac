import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
  const value: string = control.value ?? '';
  if (!value) return null;

  const hasUpperCase = /[A-Z]/.test(value);
  const hasLowerCase = /[a-z]/.test(value);
  const hasNumber = /[0-9]/.test(value);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);
  const isLongEnough = value.length >= 8;

  const checks = [hasUpperCase, hasLowerCase, hasNumber, hasSpecial, isLongEnough];
  const passed = checks.filter(Boolean).length;

  if (passed < 3) {
    return { passwordStrength: { strength: getStrengthLabel(passed), score: passed } };
  }

  return null;
}

export function getPasswordStrength(password: string): { label: string; score: number; color: string } {
  if (!password) return { label: '', score: 0, color: '' };

  const checks = [
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[!@#$%^&*(),.?":{}|<>]/.test(password),
    password.length >= 8,
  ];
  const score = checks.filter(Boolean).length;

  if (score <= 2) return { label: 'Weak', score, color: 'bg-destructive' };
  if (score <= 3) return { label: 'Fair', score, color: 'bg-warning' };
  if (score <= 4) return { label: 'Good', score, color: 'bg-primary' };
  return { label: 'Strong', score, color: 'bg-success' };
}

function getStrengthLabel(score: number): string {
  if (score <= 2) return 'weak';
  if (score <= 3) return 'fair';
  return 'good';
}
