// header.component.ts

import { Component } from '@angular/core';
import { SidebarService } from '../../service/sidebar/sidebar.service';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { UserService } from '../../service/user/user.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
    CommonModule,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  constructor(
    private sidebarService: SidebarService,
    private router: Router,
    private dialog: MatDialog,
    private userService: UserService
  ) {}

  toggleSidebar() {
    this.sidebarService.toggleSidebar();
  }

  logout() {
    // const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
    //   width: '300px',
    //   data: { message: 'Êtes-vous sûr de vouloir vous déconnecter ?' },
    // });

    // dialogRef.afterClosed().subscribe((result) => {
    //   if (result) {
    //     // Appeler la méthode logout du service

    //   }
    // });
    this.userService.logout().subscribe(() => {
      // Rediriger l'utilisateur vers la page de connexion
      this.router.navigate(['/login']);
    });
  }

  changePassword(): void {
    this.router.navigate(['/change-password']);
  }

  Profile(): void {
    this.router.navigate(['/profile']);
  }



}