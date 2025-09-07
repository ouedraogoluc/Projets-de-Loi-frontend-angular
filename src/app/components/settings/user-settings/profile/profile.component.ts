import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { User } from '../../../../model/user.model';
import { UserService } from '../../../../service/user/user.service';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ MatCardModule,
      MatButtonModule,
      MatDialogModule,
      MatTableModule,
      CommonModule,
      MatFormFieldModule,
      MatPaginatorModule,
      MatSortModule,
      MatInputModule,
      MatMenuModule,

          MatToolbarModule,
          MatIconModule,

    ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  user: User | null = null;

  constructor(private userService: UserService, private router: Router) {}
  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    // Récupérer l'utilisateur connecté depuis le localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    } else {
      // Si l'utilisateur n'est pas dans le localStorage, faire une requête API
      this.userService.getCurrentUser().subscribe(
        (user) => {
          this.user = user;
        },
        (error) => {
          console.error('Erreur lors de la récupération du profil:', error);
        }
      );
    }
  }

  editProfile(): void {
    this.router.navigate(['/edit-profile']);
  }


}
