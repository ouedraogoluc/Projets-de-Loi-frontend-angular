import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card'; // Pour les cartes
import { MatIconModule } from '@angular/material/icon'; // Pour les icônes
import { MatButtonModule } from '@angular/material/button'; // Pour les boutons
import { MatGridListModule } from '@angular/material/grid-list'; // Pour la grille
import { BaseChartDirective  } from 'ng2-charts'; // Pour les graphiques (optionnel)

@Component({
  selector: 'app-dashboard-admin',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatGridListModule,
    BaseChartDirective , // Si tu utilises des graphiques
  ],
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.scss']
})
export class DashboardAdminComponent {
  // Données pour les graphiques (optionnel)
  // public chartData = [
  //   { data: [65, 59, 80, 81, 56, 55, 40], label: 'Série A' },
  // ];
  // public chartLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil'];
  // public chartOptions = {
  //   responsive: true,
  // };
}