import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'local-use',
  imports: [NgOptimizedImage],
  template: `
  <h3>Local image</h3>

        <img
        width="800"
        height="600"
        [ngSrc]="localImages[3]"
        placeholder="data:image/webp;base64,UklGRtAAAABXRUJQVlA4IMQAAABwBQCdASoeABYAPn04lEeko6IhN/qoAJAPiWUAtOmMvNuEG3k3qonsrAxlVBwKRSuctL6AAP5RW9WtEC0SDum4fF68ZQfeqBp3ieyso2Hc2ynsYXNcHAVa/DMTVvEUDdP0bRJtvmL3wvsyJ806MJRwREZAAVSaRrRK08CE6p8y76jW+EO/e7rKmFK5yUhVi3z7XYbOSbwkJ+X7ferG15xGCnyYvNIHoozVzX9IOCk0RxXcw5ZqEee3QgU+m05NtntkAAAA"
      />


 <div
  style="
    width: 300px;
    height: 700px;
    overflow: hidden;
    position: relative;
    margin-inline: auto;
    margin-top:700px;
    padding:30px;
  "
>
  <img
    fill
    [ngSrc]="localImages[3]"
    style="object-fit: cover; z-index: -1"
  />
  <H1>Hello</H1>
  <p>testing Backgrounds</p>
</div> 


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
