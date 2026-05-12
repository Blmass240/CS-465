import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private baseUrl = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  public getTrips(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  public getTrip(tripCode: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${tripCode}`);
  }

  public addTrip(trip: any): Observable<any> {
    return this.http.post(this.baseUrl, trip);
  }

  public updateTrip(trip: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${trip.code}`, trip);
  }
}
