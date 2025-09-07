import { Component, Inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { Structure } from '../../../../model/structure.model';
import { addStructure, getStructure, updateStructure } from '../../../../store/structure/Structure.Action';
import { selectStructureList } from '../../../../store/structure/Structure.Selector';

@Component({
  selector: 'app-add-structure',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './add-structure.component.html',
  styleUrl: './add-structure.component.scss',
})
export class AddStructureComponent implements OnInit {
  title = 'Ajouter une structure';
  isEdit = false;

  structureForm = new FormGroup({
    id: new FormControl<number | null>(null),
    nom: new FormControl('', [Validators.required]),
    code: new FormControl('', [Validators.required]),
  });

  constructor(
    private store: Store,
    private toastr: ToastrService,
    private ref: MatDialogRef<AddStructureComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    if (this.data?.id > 0) {
      this.title = 'Modifier une structure';
      this.isEdit = true;

      this.store.dispatch(getStructure({ structureId: this.data.id }));
      this.store.select(selectStructureList).subscribe((item) => {
        if (item) {
          this.structureForm.patchValue({
            id: item.id ?? null,
            nom: item.nom ?? '',
            code: item.code ?? '',
          });
        }
      });
    }
  }

  saveStructure() {
    if (this.structureForm.valid) {
      const structureData: Structure = {
        id: this.structureForm.value.id ?? null,
        nom: this.structureForm.value.nom as string,
        code: this.structureForm.value.code as string,
      };

      if (!this.isEdit) {
        this.store.dispatch(addStructure({ data: structureData }));
        this.toastr.success('Opération réussie', 'Structure ajoutée');
      } else {
        this.store.dispatch(updateStructure({ data: structureData }));
        this.toastr.success('Opération réussie', 'Structure modifiée');
      }

      this.closepopup();
    }
  }

  closepopup() {
    this.ref.close();
  }
}
