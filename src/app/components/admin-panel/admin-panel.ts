import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AdminService } from '../../services/admin';
import { PublicService } from '../../services/public';
import { GalleryImage } from '../../models/gallery.interface';
import { MatCheckboxModule } from '@angular/material/checkbox';
@Component({
  selector: 'app-admin-panel',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule,MatCheckboxModule ],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.scss',
})
export class AdminPanelComponent  {
  
  private adminService = inject(AdminService);
  private publicService = inject(PublicService);

  imagenes: GalleryImage[] = [];
  titulo = '';
  descripcion = '';
  categoria = 'general';
  destacada = false;
  archivo: File | null = null;
  loading = false;
  mensaje = '';

  ngOnInit(): void {
    this.cargarGaleria();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.archivo = input.files[0];
    }
  }

  subirImagen(): void {
    if (!this.archivo) {
      this.mensaje = '❌ Selecciona una imagen';
      return;
    }
    this.loading = true;
    const formData = new FormData();
    formData.append('imagen', this.archivo);
    formData.append('titulo', this.titulo);
    formData.append('descripcion', this.descripcion);
    formData.append('categoria', this.categoria);
    formData.append('destacada', String(this.destacada));

    this.adminService.uploadGalleryImage(formData).subscribe({
      next: () => {
        this.mensaje = '✅ Imagen subida correctamente';
        this.loading = false;
        this.cargarGaleria();
        this.titulo = '';
        this.descripcion = '';
        this.archivo = null;
      },
      error: () => {
        this.mensaje = '❌ Error al subir la imagen';
        this.loading = false;
      }
    });
  }

  eliminarImagen(id: number): void {
    if (!confirm('¿Eliminar esta imagen?')) return;
    this.adminService.deleteGalleryImage(id).subscribe({
      next: () => {
        this.mensaje = '✅ Imagen eliminada';
        this.cargarGaleria();
      },
      error: () => {
        this.mensaje = '❌ Error al eliminar';
      }
    });
  }

  private cargarGaleria(): void {
    this.publicService.getGallery().subscribe({
      next: (data) => this.imagenes = data,
      error: () => {}
    });
  }
}
