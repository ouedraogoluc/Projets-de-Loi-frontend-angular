import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { User } from '../../../model/user.model';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { deleteUser, loadUser } from '../../../store/user/User.Action';
import { getUserList } from '../../../store/user/User.Selector';
import { AddUserComponent } from './add-user/add-user.component';
import { UserService } from '../../../service/user/user.service';
import { Role } from '../../../model/role.model';
import { Structure } from '../../../model/structure.model';
import { Service } from '../../../model/service.model'; // Add Service model
import { loadRole } from '../../../store/role/Role.Action';
import { getStructureList } from '../../../store/structure/Structure.Selector';
import { getRoleList } from '../../../store/role/Role.Selector';
import { loadStructure } from '../../../store/structure/Structure.Action';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { loadService } from '../../../store/service-structure/service.action'; // Import service action

import { selectServiceList } from '../../../store/service-structure/service.selectors'; // Corrected import (check file name)

@Component({
  selector: 'app-user-settings',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    CommonModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatMenuModule,
  ],
  templateUrl: './user-settings.component.html',
  styleUrls: ['./user-settings.component.scss'],
})
export class UserSettingsComponent implements OnInit, OnDestroy {
  userList: User[] = [];
  roles: Role[] = [];
  structures: Structure[] = [];
  services: Service[] = []; // Add services property
  dataSource!: MatTableDataSource<User>;
  displayedColumns: string[] = [
    'id',
    'email',
    'first_name',
    'last_name',
    'structure',
    'fonction',
    'service',
    'role',
    'action',
  ];
  subscription = new Subscription();

  constructor(
    private dialog: MatDialog,
    private store: Store,
    private userService: UserService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

ngOnInit(): void {
    this.GetallUser();
    this.fetchStructures();
    this.fetchRoles();
    this.fetchServices();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  GetallUser() {
    this.store.dispatch(loadUser());
    this.store.select(getUserList).subscribe((item) => {
      console.log('Composant: Liste des Utilisateurs', item);
      this.userList = item;
      this.dataSource = new MatTableDataSource(this.userList);
    });
  }

  fetchRoles() {
    this.store.dispatch(loadRole());
    this.store.select(getRoleList).subscribe((item) => {
      console.log('Composant: Liste des Rôles', item);
      this.roles = item;
    });
  }

  fetchStructures() {
    this.store.dispatch(loadStructure());
    this.store.select(getStructureList).subscribe((item) => {
      console.log('Composant: Liste des Structures', item);
      this.structures = item;
    });
  }

fetchServices() {
    this.store.dispatch(loadService({ page: 1 }));
    this.subscription.add(
      this.store.select(selectServiceList).subscribe((item) => {
        console.log('Composant: Liste des Services', item);
        this.services = item;
      })
    );
  }

  AddUser() {
    this.openpopup(0);
  }

  DeleteUser(userId: number) {
    if (confirm('Are you sure to delete this record ?')) {
      this.store.dispatch(deleteUser({ userId: userId }));
    }
  }

  EditUser(userId: number) {
    this.openpopup(userId);
  }

openpopup(userId: number) {
    this.dialog
      .open(AddUserComponent, {
        width: '50%',
        exitAnimationDuration: '1000ms',
        enterAnimationDuration: '1000ms',
        data: {
          id: userId,
          services: this.services, // Pass full services list
          structures: this.structures,
          roles: this.roles,
        },
      })
      .afterClosed()
      .subscribe(() => {
        this.GetallUser();
      });
  }

  assignPermissions(userId: number): void {
    this.router.navigate(['/users', userId, 'assign-roles']);
  }

  getRoleNames(roles: Role[]): string {
    return roles?.map((role) => role.name).join(', ') || 'Aucun';
  }

  generatePassword(userId: number): void {
    this.userService.generatePassword(userId).subscribe(
      (response) => {
        if (response.success) {
          this.snackBar.open('Mot de passe généré et envoyé par e-mail', 'Fermer', {
            duration: 3000,
          });
        } else {
          this.snackBar.open('Erreur lors de la génération du mot de passe', 'Fermer', {
            duration: 3000,
          });
        }
      },
      (error) => {
        console.error('Erreur lors de la génération du mot de passe:', error);
        this.snackBar.open('Erreur lors de la génération du mot de passe', 'Fermer', {
          duration: 3000,
        });
      }
    );
  }

getServiceName(serviceId: number): string {
    const service = this.services.find((s) => s.id === serviceId);
    return service?.nom || 'Inconnu';
  }
}
