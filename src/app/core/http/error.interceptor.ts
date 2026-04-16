import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../../shared/ui/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 0) {
        toastService.error('Network error. Please check your connection.');
      } else if (error.status === 401) {
        toastService.error('Session expired. Please log in again.');
      } else if (error.status >= 500) {
        toastService.error('Server error. Please try again later.');
      } else {
        const message =
          typeof error.error === 'object' && error.error?.message
            ? error.error.message
            : 'An unexpected error occurred';
        toastService.error(message);
      }

      return throwError(() => error);
    }),
  );
};
