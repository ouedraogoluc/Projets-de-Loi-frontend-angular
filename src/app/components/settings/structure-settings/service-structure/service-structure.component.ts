import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Service } from '../../../../model/service.model';
import {
  selectServiceCurrentPage,
  selectServiceError,
  selectServiceList,
  selectServicePerPage,
  selectServiceTotal,
} from '../../../../store/service-structure/service.selectors';
import {
  loadService,
  deleteService,
} from '../../../../store/service-structure/service.action';
import { AddServiceStructureComponent } from '../add-service-structure/add-service-structure.component';

@Component({
  selector: 'app-service-structure',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSortModule,
    MatPaginatorModule,
    MatMenuModule,
    MatSnackBarModule,
  ],
  templateUrl: './service-structure.component.html',
  styleUrl: './service-structure.component.scss',
})
export class ServiceStructureComponent implements OnInit, OnDestroy {
  serviceList: Service[] = [];
  dataSource = new MatTableDataSource<Service>([]);
  displayedColumns: string[] = ['id', 'nom', 'code', 'structure', 'action'];
  subscription = new Subscription();
  totalItems: number = 0;
  currentPage: number = 1;
  isLoading: boolean = false;

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private dialog: MatDialog,
    private store: Store,
    private snackBar: MatSnackBar
  ) {}
  pageSize: number = 10;

  ngOnInit(): void {
    this.getAllServices(this.currentPage);
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;

    this.subscription.add(
      this.store.select(selectServiceList).subscribe((services) => {
        this.serviceList = services || [];
        this.dataSource.data = this.serviceList;
        this.isLoading = false;
      })
    );

    this.subscription.add(
      this.store.select(selectServiceTotal).subscribe((total) => {
        this.totalItems = total || 0;
      })
    );

    this.subscription.add(
      this.store.select(selectServiceCurrentPage).subscribe((page) => {
        this.currentPage = page || 1;
      })
    );

    this.subscription.add(
      this.store.select(selectServicePerPage).subscribe((perPage) => {
        this.pageSize = perPage || this.pageSize;
        if (this.paginator) {
          this.paginator.pageSize = this.pageSize;
        }
      })
    );

    this.subscription.add(
      this.store.select(selectServiceError).subscribe((error) => {
        if (error) {
          this.snackBar
            .open(
              `Error loading services: ${error.message || 'Unknown error'}`,
              'Retry',
              { duration: 5000 }
            )
            .onAction()
            .subscribe(() => {
              this.getAllServices(this.currentPage);
            });
          this.isLoading = false;
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  getAllServices(page: number = 1) {
    this.isLoading = true;
    this.store.dispatch(loadService({ page }));
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  addService() {
    this.openDialog(0);
  }

  editService(serviceId: number) {
    this.openDialog(serviceId);
  }

  deleteService(serviceId: number) {
    if (confirm('Are you sure you want to delete this service?')) {
      this.store.dispatch(deleteService({ serviceId }));
      this.snackBar.open('Service deleted successfully', 'Close', {
        duration: 3000,
      });
    }
  }

  openDialog(serviceId: number) {
    this.dialog
      .open(AddServiceStructureComponent, {
        width: '50%',
        enterAnimationDuration: '500ms',
        exitAnimationDuration: '500ms',
        data: { id: serviceId },
      })
      .afterClosed()
      .subscribe(() => {
        this.getAllServices(this.currentPage);
      });
  }

  pageChanged(event: any) {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.getAllServices(this.currentPage);
  }
}
