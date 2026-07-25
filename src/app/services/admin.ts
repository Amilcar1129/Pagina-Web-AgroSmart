import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment/environment';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  uploadGalleryImage(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/gallery`, formData);
  }

  deleteGalleryImage(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/gallery/${id}`);
  }
}