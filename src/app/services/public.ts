import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment/environment';
import { Stats } from '../models/stats.interface';
import { GalleryImage } from '../models/gallery.interface';

@Injectable({ providedIn: 'root' })
export class PublicService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getStats(): Observable<Stats> {
    return this.http.get<Stats>(`${this.apiUrl}/public/stats`);
  }

  getGallery(): Observable<GalleryImage[]> {
    return this.http.get<GalleryImage[]>(`${this.apiUrl}/public/gallery`);
  }
}