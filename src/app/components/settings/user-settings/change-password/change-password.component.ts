import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '../../../../service/user/user.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { provideNativeDateAdapter } from '@angular/material/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-change-password',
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
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
})
export class ChangePasswordComponent {
  changePasswordForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private snackBar: MatSnackBar
  ) {

    this.changePasswordForm = this.fb.group(
      {
        oldPassword: ['', Validators.required],
        newPassword: ['', [Validators.required, Validators.minLength(8)]],
        confirmNewPassword: ['', Validators.required],
      },
      {
        validators: this.passwordMatchValidator,
      }
    );


  }
  passwordMatchValidator(formGroup: FormGroup) {
    const newPassword = formGroup.get('newPassword')?.value;
    const confirmNewPassword = formGroup.get('confirmNewPassword')?.value;
    return newPassword === confirmNewPassword ? null : { passwordMismatch: true };
  }

  onSubmit(): void {
    if (this.changePasswordForm.invalid) {
      this.snackBar.open(
        'Veuillez remplir tous les champs correctement',
        'Fermer',
        {
          duration: 3000,
        }
      );
      return;
    }

    const { oldPassword, newPassword, confirmNewPassword } =
      this.changePasswordForm.value;

    if (newPassword !== confirmNewPassword) {
      this.snackBar.open(
        'Les nouveaux mots de passe ne correspondent pas',
        'Fermer',
        {
          duration: 3000,
        }
      );
      return;
    }

    this.userService.changePassword(oldPassword, newPassword).subscribe(
      (response) => {
        this.snackBar.open(response.message, 'Fermer', { duration: 3000 });
        this.changePasswordForm.reset();
      },
      (error) => {
        let errorMessage = 'Erreur inconnue';
        if (error.status === 400) {
          errorMessage = 'Ancien mot de passe incorrect';
        } else if (error.status === 401) {
          errorMessage = 'Session expirée, reconnectez-vous';
        }
        this.snackBar.open(errorMessage, 'Fermer', { duration: 3000 });
      }
    );

  }

}
