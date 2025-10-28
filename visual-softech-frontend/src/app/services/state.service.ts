import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StateService {
  // Change this URL if your backend runs on a different port
  private baseUrl = 'https://localhost:44377/api/state';

  constructor(private http: HttpClient) {}

  // ✅ Fetch all states from backend
  getStates(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }
}
