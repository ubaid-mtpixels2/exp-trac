import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import type { LoginRequest, SignupRequest, AuthResponse } from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return of({
      user: {
        id: 'usr_' + Math.random().toString(36).slice(2, 10),
        email: credentials.email,
        name: credentials.email.split('@')[0],
      },
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' + btoa(JSON.stringify({ email: credentials.email })),
    }).pipe(delay(800));
  }

  signup(data: SignupRequest): Observable<AuthResponse> {
    return of({
      user: {
        id: 'usr_' + Math.random().toString(36).slice(2, 10),
        email: data.email,
        name: data.name,
      },
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' + btoa(JSON.stringify({ email: data.email })),
    }).pipe(delay(800));
  }
}
