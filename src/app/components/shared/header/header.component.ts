import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  template: `
    <header class="sticky top-0 z-50">
      <app-navbar></app-navbar>
    </header>
  `
})
export class HeaderComponent {}
