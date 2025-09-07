import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { checkAuth } from './auth/state/auth.actions';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  implements OnInit {
  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(checkAuth());
  }
  title = 'transmission-lois';
}
