import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-image-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <!-- Main Image -->
      <div class="mb-4">
        <img 
          [src]="selectedImage()"
          [alt]="productName"
          class="w-full h-96 object-cover rounded-lg shadow-md"
        />
      </div>

      <!-- Thumbnails -->
      @if (images.length > 1) {
        <div class="flex gap-2 overflow-x-auto">
          @for (image of images; track $index) {
            <button 
              (click)="selectImage(image)"
              class="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors"
              [class.border-blue-600]="selectedImage() === image"
              [class.border-transparent]="selectedImage() !== image"
            >
              <img 
                [src]="image"
                [alt]="productName + ' image ' + ($index + 1)"
                class="w-full h-full object-cover"
              />
            </button>
          }
        </div>
      }
    </div>
  `
})
export class ProductImageGalleryComponent {
  @Input({ required: true }) images: string[] = [];
  @Input({ required: true }) productName: string = '';

  selectedImage = signal('');

  ngOnInit(): void {
    if (this.images.length > 0) {
      this.selectedImage.set(this.images[0]);
    }
  }

  ngOnChanges(): void {
    if (this.images.length > 0) {
      this.selectedImage.set(this.images[0]);
    }
  }

  selectImage(image: string): void {
    this.selectedImage.set(image);
  }
}
