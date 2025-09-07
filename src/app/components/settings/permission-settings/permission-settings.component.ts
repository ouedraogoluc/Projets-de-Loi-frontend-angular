import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Permission } from '../../../model/permission.model';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { getPermissionList } from '../../../store/permissions/Permission.Selector';
import { loadPermission } from '../../../store/permissions/Permission.Action';
@Component({
  selector: 'app-permission-settings',
  standalone: true,
 imports: [
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    CommonModule,
  ],  templateUrl: './permission-settings.component.html',
  styleUrl: './permission-settings.component.scss'
})
export class PermissionSettingsComponent implements OnInit, OnDestroy {

   permisList: Permission[] = [];
    dataSource!: MatTableDataSource<Permission>;
  displayedColumns: string[] = ['id', 'name', 'description'];
   subscription = new Subscription();

    ngOnDestroy(): void {
      this.subscription.unsubscribe();
    }

    constructor(private dialog: MatDialog, private store: Store, private router: Router) {}

    ngOnInit(): void {
      this.GetallPermission();
    }

    GetallPermission() {
      this.store.dispatch(loadPermission());
      this.store.select(getPermissionList).subscribe((item) => {
        this.permisList = item;
        this.dataSource = new MatTableDataSource(this.permisList);
      });
    }
}
