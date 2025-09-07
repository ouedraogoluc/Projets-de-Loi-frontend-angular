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
import { MatSnackBar } from '@angular/material/snack-bar';
import { Structure } from '../../../model/structure.model';
import { loadStructure, deleteStructure } from '../../../store/structure/Structure.Action';
import { getStructureList } from '../../../store/structure/Structure.Selector';
import { AddStructureComponent } from './add-structure/add-structure.component';

@Component({
  selector: 'app-structure-settings',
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
  ],
  templateUrl: './structure-settings.component.html',
  styleUrl: './structure-settings.component.scss',
})
export class StructureSettingsComponent implements OnInit, OnDestroy {
  structureList: Structure[] = [];
  dataSource = new MatTableDataSource<Structure>([]);
  displayedColumns: string[] = ['id', 'nom', 'code', 'action'];
  subscription = new Subscription();

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private dialog: MatDialog,
    private store: Store,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.GetallStructure();
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  GetallStructure() {
    this.store.dispatch(loadStructure());
    this.subscription.add(
      this.store.select(getStructureList).subscribe((item) => {
        this.structureList = item || [];
        this.dataSource.data = this.structureList;
      })
    );
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddStructure() {
    this.openpopup(0);
  }

  EditStructure(structureId: number) {
    this.openpopup(structureId);
  }

  DeleteStructure(structureId: number) {
    if (confirm('Voulez-vous vraiment supprimer cette structure ?')) {
      this.store.dispatch(deleteStructure({ structureId }));
      this.snackBar.open('Structure supprimée avec succès', 'Fermer', {
        duration: 3000,
      });
    }
  }

  openpopup(structureId: number) {
    this.dialog
      .open(AddStructureComponent, {
        width: '50%',
        enterAnimationDuration: '1000ms',
        exitAnimationDuration: '1000ms',
        data: {
          id: structureId,
        },
      })
      .afterClosed()
      .subscribe(() => {
        this.GetallStructure();
      });
  }
}
