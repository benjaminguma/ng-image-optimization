import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'local-use',
  imports: [NgOptimizedImage],
  template: `
  <h3>Local image</h3>
  @for (img of   localImages; track $index) {
    <div style="padding-top: 200px">
      <img
        width="800"
        height="600"
        [ngSrc]="img"
      />
   </div>
  }
  `,
  styles: ``
})
export class LocalImageComponent {
  localImages = ["2.webp", "3.webp", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg"]
}
