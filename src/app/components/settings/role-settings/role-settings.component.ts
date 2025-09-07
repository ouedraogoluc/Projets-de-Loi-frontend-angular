import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Role } from '../../../model/role.model';
import { Subscription } from 'rxjs';
import { loadRole } from '../../../store/role/Role.Action';
import { getRoleList } from '../../../store/role/Role.Selector';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
@Component({
  selector: 'app-role-settings',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    CommonModule,
  ],
  templateUrl: './role-settings.component.html',
  styleUrl: './role-settings.component.scss',
})
export class RoleSettingsComponent implements OnInit, OnDestroy {
  roleList: Role[] = [];
  dataSource!: MatTableDataSource<Role>;
// src/app/components/role-settings/role-settings.component.ts
displayedColumns: string[] = ['id', 'name', 'action'];
 subscription = new Subscription();

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  constructor(private dialog: MatDialog, private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.GetallSRoles();
  }

  GetallSRoles() {
    this.store.dispatch(loadRole());
    this.store.select(getRoleList).subscribe((item) => {
      this.roleList = item;
      this.dataSource = new MatTableDataSource(this.roleList);
    });
  }

  assignPermissions(roleId: number): void {
    this.router.navigate(['/assign-permissions', roleId]);
  }

  
}
