import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, switchMap } from 'rxjs';
import { PublicUser, RegisterUser, LoginResponse, LoginUser } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/v1/auth';
  private readonly accessToken = signal<string | null>(null);
  readonly token = this.accessToken.asReadonly();
  private readonly signedInUser = signal<PublicUser | null>(null);
  readonly currentUser = this.signedInUser.asReadonly();

  register(user: RegisterUser): Observable<PublicUser> {
    return this.http.post<PublicUser>(`${this.apiUrl}/register`, user);
  }

  login(user: LoginUser): Observable<PublicUser> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, user).pipe(
      switchMap(({ token }) => {
        this.accessToken.set(token);

        return this.http.get<PublicUser>(`${this.apiUrl}/me`).pipe(
          tap({
            next: (profile) => this.signedInUser.set(profile),
            error: () => {
              this.accessToken.set(null);
              this.signedInUser.set(null);
            },
          })
        );
      })
    );
  }
  logout(): void {
    this.accessToken.set(null);
    this.signedInUser.set(null);
  }
}