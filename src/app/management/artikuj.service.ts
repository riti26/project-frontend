import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ArtikujService {
  private apiUrl = 'https://localhost:7166';

  constructor(private http: HttpClient, private router: Router) {}

  
}
