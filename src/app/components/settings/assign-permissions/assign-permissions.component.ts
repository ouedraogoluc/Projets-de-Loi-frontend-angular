import { Component, OnInit } from '@angular/core';
import { Role } from '../../../model/role.model';
import { Permission } from '../../../model/permission.model';
import { ActivatedRoute } from '@angular/router';
import { RoleService } from '../../../service/role/role.service';
import { PermissionService } from '../../../service/permission/permission.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-assign-permissions',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    CommonModule,
    MatListModule,
  ],
  templateUrl: './assign-permissions.component.html',
  styleUrl: './assign-permissions.component.scss',
})
export class AssignPermissionsComponent implements OnInit {
  roleId!: number;
  role!: Role;
  permissions: Permission[] = [];
  selectedPermissionIds: number[] = [];

  dataSource!: MatTableDataSource<Role>;
  displayedColumns: string[] = ['id', 'name', 'description'];
  subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private roleService: RoleService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {
    // Récupérer le paramètre roleId de l'URL
    this.roleId = +this.route.snapshot.paramMap.get('roleId')!;
    this.loadRole();
    this.loadPermissions();
  }

  loadRole(): void {
    this.roleService.getRoleById(this.roleId).subscribe((role) => {
      if (role) {
        this.role = role;
        this.selectedPermissionIds = role.permissions.map(
          (permission) => permission.id
        );
      }
    });
  }




  // Charger la liste des permissions
  loadPermissions(): void {
    this.permissionService.getPermissionsAll().subscribe((permissions) => {
      this.permissions = permissions;
    });
  }

  // Assigner les permissions sélectionnées au rôle
  assignPermissions(): void {
    this.roleService
      .assignPermissions(this.roleId, this.selectedPermissionIds)
      .subscribe((response) => {
        if (response) {
          alert('Permissions assignées avec succès !');
          this.loadRole();
        }
      });
  }

  // Gérer les changements de sélection des permissions
  onPermissionChange(permissionId: number): void {
    const index = this.selectedPermissionIds.indexOf(permissionId);
    if (index === -1) {
      this.selectedPermissionIds.push(permissionId);
    } else {
      this.selectedPermissionIds.splice(index, 1); 
    }
  }

}