import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PublicService } from '../../services/public';
import { Stats } from '../../models/stats.interface';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions, ChartType } from 'chart.js';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);
@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, BaseChartDirective],
  templateUrl: './estadisticas.html',
  styleUrl: './estadisticas.scss',
})
export class EstadisticasComponent implements OnInit  {

  private publicService = inject(PublicService);
  stats: Stats | null = null;
  loading = true;

  barChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Hectáreas por Cantón', font: { size: 16 } }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };
  barChartType: 'bar' = 'bar';

  ngOnInit(): void {
    this.publicService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
        this.actualizarGrafica(data.hectareasPorCanton);
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  private actualizarGrafica(data: { canton: string; total_hectareas: number }[]): void {
    this.barChartData = {
      labels: data.map(item => item.canton),
      datasets: [{
        data: data.map(item => item.total_hectareas),
        backgroundColor: '#2e7d32',
        borderRadius: 4
      }]
    };
  }
}