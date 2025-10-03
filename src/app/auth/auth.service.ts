import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'https://localhost:7166';

  constructor(private http: HttpClient, private router: Router) {}

  // ---------- AUTH ----------
  login(username: string, password: string) {
    return this.http.post<{ token: string; role: string }>(
      `${this.apiUrl}/api/Auth/login`,
      { username, password }
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getRole() {
    return localStorage.getItem('role');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.getRole() === 'Admin';
  }

  isOperator(): boolean {
    return this.getRole() === 'Operator';
  }

  // ---------- HELPERS ----------
  private getAuthHeaders() {
    const token = this.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  // ---------- API CALLS ----------
  // Admin only
  getAdminData() {
    return this.http.get<{ message: string }>(
      `${this.apiUrl}/api/Artikuj/GetAdminData`,
      { headers: this.getAuthHeaders() }
    );
  }

  // Operator only
  getOperatorData() {
    return this.http.get<{ message: string }>(
      `${this.apiUrl}/api/Artikuj/GetOperatorData`,
      { headers: this.getAuthHeaders() }
    );
  }

  // Artikuj CRUD
  getArtikuj() {
    return this.http.get<any[]>(
      `${this.apiUrl}/api/Artikuj`,
      { headers: this.getAuthHeaders() }
    );
  }

  addArtikull(art: any) {   // Operator
    return this.http.post(
      `${this.apiUrl}/api/Artikuj`,
      art,
      { headers: this.getAuthHeaders() }
    );
  }

  updateArtikull(id: number, art: any) {  // Admin
    return this.http.put(
      `${this.apiUrl}/api/Artikuj/${id}`,
      art,
      { headers: this.getAuthHeaders() }
    );
  }

  deleteArtikull(id: number) {  // Admin
    return this.http.delete(
      `${this.apiUrl}/api/Artikuj/${id}`,
      { headers: this.getAuthHeaders() }
    );
  }
}
