import { Component, Inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Structure } from '../../../../model/structure.model';
import { Service } from '../../../../model/service.model';
import { loadStructure } from '../../../../store/structure/Structure.Action';
import { getStructureList } from '../../../../store/structure/Structure.Selector';
import { addService, getService, updateService } from '../../../../store/service-structure/service.action';
import { selectSelectedService } from '../../../../store/service-structure/service.selectors';

@Component({
  selector: 'app-add-service-structure',
  standalone: true,
  imports: [
       CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,],
  templateUrl: './add-service-structure.component.html',
  styleUrl: './add-service-structure.component.scss'
})
export class AddServiceStructureComponent  implements OnInit {
title = 'Add Service';
  isEdit = false;
  structures: Structure[] = [];

  serviceForm = new FormGroup({
    id: new FormControl<number | null>(null),
    nom: new FormControl('', [Validators.required]),
    code: new FormControl('', [Validators.required]), // Changed from 'content' to 'code'
    structure_id: new FormControl<number | null>(null, [Validators.required]),
  });

  constructor(
    private store: Store, // Corrected naming from 'service' to 'store'
    private snackBar: MatSnackBar,
    private ref: MatDialogRef<AddServiceStructureComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number }
  ) {}

  ngOnInit(): void {
    // Load structures for the dropdown
    this.store.dispatch(loadStructure());
    this.store.select(getStructureList).subscribe((item) => {
      this.structures = Array.isArray(item) ? item : []; // Ensure item is an array
    });

    if (this.data?.id > 0) {
      this.title = 'Edit Service';
      this.isEdit = true;

      this.store.dispatch(getService({ serviceId: this.data.id }));
      this.store.select<Service | null>(selectSelectedService).subscribe((item) => {
        if (item) {
          this.serviceForm.patchValue({ // Changed from 'patch' to 'patchValue'
            id: item.id ?? null,
            nom: item.nom ?? '',
            code: item.code ?? '', // Changed from 'content' to 'code'
            structure_id: item.structure_id ?? null,
          });
        }
      });
    }
  }

  saveService() {
    if (this.serviceForm.valid) {
      const serviceData: Service = {
        id: this.serviceForm.value.id ?? null,
        nom: this.serviceForm.value.nom as string,
        code: this.serviceForm.value.code as string, // Changed from 'content' to 'code'
        structure_id: this.serviceForm.value.structure_id as number, // Corrected from 'data' to 'structure_id'
      };

      if (!this.isEdit) {
        this.store.dispatch(addService({ data: serviceData }));
        this.snackBar.open('Service added successfully', 'Close', { duration: 3000 });
      } else {
        this.store.dispatch(updateService({ data: serviceData }));
        this.snackBar.open('Service updated successfully', 'Close', { duration: 3000 });
      }

      this.close();
    }
  }

  close() {
    this.ref.close();
  }
}
