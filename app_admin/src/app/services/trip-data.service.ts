import { Injectable, Inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BROWSER_STORAGE } from './storage';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private baseUrl = 'http://localhost:3000/api/trips';

  constructor(
    private http: HttpClient,
    @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}

  // -----------------------
  // Helper: JWT headers
  // -----------------------
  private getAuthHeaders(): HttpHeaders {
    const token = this.storage.getItem('travlr-token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // -----------------------
  // GET all trips (public)
  // -----------------------
  public getTrips(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  // -----------------------
  // GET one trip (public)
  // -----------------------
  public getTrip(tripCode: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${tripCode}`);
  }

  // -----------------------
  // ADD trip (protected)
  // -----------------------
  public addTrip(trip: any): Observable<any> {
    return this.http.post(
      this.baseUrl,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }

  // -----------------------
  // UPDATE trip (protected)
  // -----------------------
  public updateTrip(trip: any): Observable<any> {
    return this.http.put(
      `${this.baseUrl}/${trip.code}`,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }
}
