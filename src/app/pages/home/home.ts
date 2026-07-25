import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero';
import { ProyectoComponent } from '../../components/proyecto/proyecto';
import { EstadisticasComponent } from '../../components/estadisticas/estadisticas';
import { GaleriaComponent } from '../../components/galeria/galeria'
import { AlianzasComponent } from '../../components/alianzas/alianzas';
import { ContactoComponent } from '../../components/contacto/contacto';
import { Navbar } from '../../components/navbar/navbar';
@Component({
  selector: 'app-home',
  imports: [   CommonModule,
    Navbar,
    HeroComponent,
    ProyectoComponent,
    EstadisticasComponent,
    GaleriaComponent,
    AlianzasComponent,
    ContactoComponent,
    ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent  {

}
