import { Component, Inject, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ToastrService } from 'ngx-toastr';
import { Store } from '@ngrx/store';
import {
  addUser,
  getUser,
  updateUser,
} from '../../../../store/user/User.Action';
import { selectUserList } from '../../../../store/user/User.Selector';
import { User } from '../../../../model/user.model';
import { Role } from '../../../../model/role.model';
import { Structure } from '../../../../model/structure.model';
import { Service } from '../../../../model/service.model';
import { CommonModule } from '@angular/common';
import { loadRole } from '../../../../store/role/Role.Action';
import { getRoleList } from '../../../../store/role/Role.Selector';
import { getStructureList } from '../../../../store/structure/Structure.Selector';
import { loadStructure } from '../../../../store/structure/Structure.Action';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [
    MatCardModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    CommonModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.scss'],
})
export class AddUserComponent implements OnInit {
  roles: Role[] = [];
  structures: Structure[] = [];
  services: Service[] = [];
  filteredServices: Service[] = [];
  title = 'Ajouter un utilisateur';
  isEdit = false;
  dialodata: any;

  constructor(
    private store: Store,
    private ref: MatDialogRef<AddUserComponent>,
    private toastr: ToastrService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.dialodata = this.data;
    this.roles = this.data.roles || [];
    this.structures = this.data.structures || [];
    this.services = this.data.services || [];

    this.userForm.get('structure_id')?.valueChanges.subscribe((structureId) => {
      this.filteredServices = this.services.filter(
        (service) => service.structure_id === structureId
      );
      const currentServiceId = this.userForm.get('service_id')?.value;
      if (
        currentServiceId &&
        !this.filteredServices.some((s) => s.id === currentServiceId)
      ) {
        this.userForm.get('service_id')?.setValue(null);
      }
    });

    if (this.dialodata.id > 0) {
      this.title = 'Modifier un utilisateur';
      this.isEdit = true;

      this.store.dispatch(getUser({ userId: this.dialodata.id }));
      this.store.select(selectUserList).subscribe((item) => {
        if (item) {
          this.userForm.patchValue({
            id: item.id ?? null,
            email: item.email ?? '',
            password: item.password ?? '',
            first_name: item.first_name ?? '',
            last_name: item.last_name ?? '',
            phone: item.phone ?? '',
            structure_id: item.structure_id ?? null,
            service_id: item.service_id ?? null,
            fonction: item.fonction ?? '',
            status: item.status ?? false,
            role_id: item.roles?.[0]?.id ?? null,
          });
          const structureId = item.structure_id;
          this.filteredServices = this.services.filter(
            (service) => service.structure_id === structureId
          );
        }
      });
    } else {
      this.filteredServices = [];
    }
  }

  userForm = new FormGroup({
    id: new FormControl<number | null>(null),
    email: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
    first_name: new FormControl('', Validators.required),
    phone: new FormControl('', Validators.required),
    last_name: new FormControl(''),
    role_id: new FormControl<number | null>(null, Validators.required),
    structure_id: new FormControl<number | null>(null, Validators.required),
    service_id: new FormControl<number | null>(null, Validators.required),
    fonction: new FormControl(''),
    status: new FormControl<boolean>(false),
  });

  fetchRoles() {
    this.store.dispatch(loadRole());
    this.store.select(getRoleList).subscribe((item) => {
      console.log('Rôles reçus:', item);
      this.roles = item;
    });
  }

  fetchStructures() {
    this.store.dispatch(loadStructure());
    this.store.select(getStructureList).subscribe((item) => {
      console.log('Structures reçues:', item);
      this.structures = item;
    });
  }

  saveUser() {
    if (this.userForm.valid) {
      const selectedServiceId = this.userForm.value.service_id as number;
      const selectedService = this.filteredServices.find(
        (service) => service.id === selectedServiceId
      );

      let userData: User = {
        id: this.userForm.value.id ?? null,
        email: this.userForm.value.email as string,
        password: this.userForm.value.password as string,
        first_name: this.userForm.value.first_name as string,
        last_name: this.userForm.value.last_name as string,
        phone: this.userForm.value.phone as string,
        structure_id: this.userForm.value.structure_id as number,
        service_id: this.userForm.value.service_id as number,
        fonction: this.userForm.value.fonction as string,
        service: selectedService ? selectedService.nom : '', // Add service name
        status: this.userForm.value.status as boolean,
      };

      if (!this.isEdit) {
        this.store.dispatch(addUser({ data: userData }));
      } else {
        this.store.dispatch(updateUser({ data: userData }));
      }

      this.toastr.success(
        'Opération réussie',
        this.isEdit ? 'Utilisateur modifié' : 'Utilisateur ajouté'
      );
      this.closepopup();
    }
  }

  closepopup() {
    this.ref.close();
  }
}
