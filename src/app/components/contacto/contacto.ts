import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-contacto',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss',
})
export class ContactoComponent  {
formData = { nombre: '', email: '', mensaje: '' };
  enviado = false;

  onSubmit(): void {
    // Aquí iría la lógica para enviar el mensaje (vía email o a la BD)
    console.log('Datos de contacto:', this.formData);
    this.enviado = true;
    setTimeout(() => this.enviado = false, 5000);
  }
}
