import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PublicService } from '../../services/public';
import { GalleryImage } from '../../models/gallery.interface';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { environment } from '../../environment/environment';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  templateUrl: './galeria.html',
  styleUrl: './galeria.scss',
})
export class GaleriaComponent implements OnInit {
  private publicService = inject(PublicService);
  imagenes: GalleryImage[] = [];
  loading = true;

  getImageUrl(src: string): string {
    if (!src) return '';
    const uploadBase = environment.uploadUrl.replace(/\/+$/,'');
    // If already an absolute URL or already contains the upload base, return as-is
    if (/^https?:\/\//i.test(src) || src.indexOf(uploadBase) === 0) return src;
    // Remove leading slashes
    let trimmed = src.replace(/^\/+/, '');
    // Avoid duplicate 'uploads/' segment if API returned a path starting with 'uploads/'
    trimmed = trimmed.replace(/^uploads\//i, '');
    return `${uploadBase}/${trimmed}`;
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    // 1x1 transparent GIF fallback
    img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';
  }

  ngOnInit(): void {
    this.publicService.getGallery().subscribe({
      next: (data) => {
        this.imagenes = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}