import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="flex items-center space-x-2 text-sm mb-6">
      <a routerLink="/" class="text-gray-500 hover:text-gray-700 transition-colors">Home</a>
      @for (item of items; track $index) {
        <span class="text-gray-400">/</span>
        @if (item.route) {
          <a [routerLink]="item.route" class="text-gray-500 hover:text-gray-700 transition-colors">{{ item.label }}</a>
        } @else {
          <span class="text-gray-900 font-medium">{{ item.label }}</span>
        }
      }
    </nav>
  `
})
export class BreadcrumbComponent {
  @Input() items: BreadcrumbItem[] = [];
}
