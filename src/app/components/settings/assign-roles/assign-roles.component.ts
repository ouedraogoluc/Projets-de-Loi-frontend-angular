import { Component, OnInit } from '@angular/core';
import { User } from '../../../model/user.model';
import { Role } from '../../../model/role.model';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../../service/user/user.service';
import { RoleService } from '../../../service/role/role.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assign-roles',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatListModule, CommonModule],
  templateUrl: './assign-roles.component.html',
  styleUrls: ['./assign-roles.component.scss'],
})
export class AssignRolesComponent implements OnInit {
  userId!: number;
  user!: User;
  roles: Role[] = [];
  selectedRoleIds: number[] = [];

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private roleService: RoleService
  ) {}

  ngOnInit(): void {
    this.userId = +this.route.snapshot.paramMap.get('userId')!;
    this.loadUser();
    this.loadRoles();
  }

  loadUser(): void {
    this.userService.getUserById(this.userId).subscribe((user) => {
      if (user) {
        this.user = user;
        // Initialiser selectedRoleIds avec les IDs des rôles déjà assignés
        this.selectedRoleIds = user.roles
          ? user.roles.map((role) => role.id)
          : [];
        console.log('Initial Selected Role IDs:', this.selectedRoleIds);
      }
    });
  }

  loadRoles(): void {
    this.roleService.getRolesAll().subscribe((roles) => {
      this.roles = roles;
      console.log('Roles loaded:', this.roles); 
    });
  }

  onRoleChange(roleId: number): void {
    if (roleId === -1) {
      console.warn('ID de rôle invalide :', roleId);
      return;
    }

    const index = this.selectedRoleIds.indexOf(roleId);
    if (index === -1) {
      // Ajouter l'ID du rôle s'il n'est pas déjà sélectionné
      this.selectedRoleIds.push(roleId);
    } else {
      // Supprimer l'ID du rôle s'il est déjà sélectionné
      this.selectedRoleIds.splice(index, 1);
    }
    console.log('IDs des rôles sélectionnés mis à jour :', this.selectedRoleIds); // Débogage
  }

  assignRoles(): void {
    if (this.selectedRoleIds.length === 0) {
      alert('Veuillez sélectionner au moins un rôle.');
      return;
    }

    this.userService.assignRoles(this.userId, this.selectedRoleIds).subscribe(
      (response) => {
        if (response) {
          alert('Rôles assignés avec succès !');
          this.loadUser(); // Recharger les données de l'utilisateur
        }
      },
      (error) => {
        console.error('❌ Erreur lors de l\'assignation des rôles:', error);
      }
    );
  }
}