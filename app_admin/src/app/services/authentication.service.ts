import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BROWSER_STORAGE } from '../storage';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  private baseUrl = 'http://localhost:3000/api';

  authResp: AuthResponse = new AuthResponse();

  constructor(
    private http: HttpClient,
    private tripDataService: TripDataService,
    @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}

  // ------------------------
  // LOGIN
  // ------------------------
  public login(user: User, password: string): void {

    this.tripDataService.login(user, password)
      .subscribe({
        next: (value: any) => {

          if (value) {
            this.authResp = value;
            this.saveToken(this.authResp.token);
          }
        },
        error: (err) => {
          console.log('Login error:', err);
        }
      });
  }

  // ------------------------
  // REGISTER
  // ------------------------
  public register(user: User, password: string): void {

    this.tripDataService.register(user, password)
      .subscribe({
        next: (value: any) => {

          if (value) {
            this.authResp = value;
            this.saveToken(this.authResp.token);
          }
        },
        error: (err) => {
          console.log('Register error:', err);
        }
      });
  }

  // ------------------------
  // TOKEN STORAGE
  // ------------------------
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  public getToken(): string {
    return this.storage.getItem('travlr-token') || '';
  }

  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // ------------------------
  // AUTH STATE
  // ------------------------
  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) return false;

    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp > (Date.now() / 1000);
  }

  public getCurrentUser(): User {
    const token = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));
    return { email, name } as User;
  }
}
