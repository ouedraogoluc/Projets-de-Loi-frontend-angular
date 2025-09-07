import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog'; // Importe MatDialogModule
import { MatButtonModule } from '@angular/material/button'; // Importe MatButtonModule

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule], // Ajoute les modules ici
  providers: [
    { provide: MAT_DIALOG_DATA, useValue: {} },
    { provide: MatDialogRef, useValue: {} }
  ],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss'
})
export class ConfirmationDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmationDialogComponent>, // Injectez MatDialogRef
    @Inject(MAT_DIALOG_DATA) public data: { message: string } // Injectez les données
  ) {}

  // Méthode pour fermer la boîte de dialogue avec la réponse "Oui"
  onYesClick(): void {
    this.dialogRef.close(true); // Fermer la boîte de dialogue avec la valeur true
  }

  // Méthode pour fermer la boîte de dialogue avec la réponse "Non"
  onNoClick(): void {
    this.dialogRef.close(false); // Fermer la boîte de dialogue avec la valeur false
  }
}