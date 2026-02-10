import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center gap-2">
      <div class="flex text-yellow-400">
        @for (star of stars; track $index) {
          <span class="text-lg">
            @if (star === 'full') {
              ★
            } @else if (star === 'half') {
              ⭐
            } @else {
              ☆
            }
          </span>
        }
      </div>
      <span class="text-sm text-gray-500">({{ reviewCount }} reviews)</span>
    </div>
  `
})
export class StarRatingComponent {
  @Input() rating: number = 0;
  @Input() reviewCount: number = 0;

  get stars(): string[] {
    const fullStars = Math.floor(this.rating);
    const hasHalfStar = this.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    const result: string[] = [];
    for (let i = 0; i < fullStars; i++) result.push('full');
    if (hasHalfStar) result.push('half');
    for (let i = 0; i < emptyStars; i++) result.push('empty');
    
    return result;
  }
}
