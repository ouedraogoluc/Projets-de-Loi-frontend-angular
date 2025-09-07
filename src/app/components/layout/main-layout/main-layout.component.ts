import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../header/header.component';
import { SidenavComponent } from '../../sidenav/sidenav.component';
import { FooterComponent } from '../../footer/footer.component';
import { SidebarService } from '../../../service/sidebar/sidebar.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent, // Ajoute HeaderComponent ici
    SidenavComponent, // Ajoute SidenavComponent ici
    FooterComponent, // Ajoute FooterComponent ici
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {

   isSidebarVisible = true;

    constructor(private sidebarService: SidebarService) {}

    ngOnInit() {
      this.sidebarService.sidebarVisibility$.subscribe((isVisible) => {
        console.log(isVisible);
        this.isSidebarVisible = isVisible;
      });
    }
 }