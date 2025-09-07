import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon'; // Importe MatIconModule pour les icônes

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [MatIconModule], // Importe MatIconModule ici
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent { }