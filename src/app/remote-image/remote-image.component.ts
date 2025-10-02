import { NgOptimizedImage, provideCloudinaryLoader } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'remote-image-use',
  imports: [NgOptimizedImage],
  providers: [provideCloudinaryLoader('https://res.cloudinary.com/dqydioa17')],
  template: `
  <h3>Remote images</h3>
@for (img of remoteImages; track $index) {
  <div class="">
    <img
      width="800"
      height="590"
      [ngSrc]="img"
    />

  </div>
}
  `,
  styles: ``
})
export class RemoteImageComponent {
  remoteImages = ['jcuh90sdncxwugdsqh40', 'qowugcszjxcdixvalvcp', 'err9wujrz1epkrhjbjtz', 'fypu0o7ea3ssvu4m97uh']
}




