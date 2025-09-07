import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common'; // Import CommonModule here
import { Store } from '@ngrx/store';
import { login } from '../state/auth.actions';
import { selectAuthError } from '../state/auth.selectors';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private store: Store) {
    this.store.select(selectAuthError).subscribe((error) => {
      this.errorMessage = error || '';
    });
  }

  onSubmit() {
    this.store.dispatch(login({ email: this.email, password: this.password }));
  }
}
