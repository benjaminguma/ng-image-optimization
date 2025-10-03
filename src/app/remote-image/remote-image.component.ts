import { IMAGE_CONFIG, NgOptimizedImage, provideCloudinaryLoader } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'remote-image-use',
  imports: [NgOptimizedImage],
  providers: [provideCloudinaryLoader('https://res.cloudinary.com/dqydioa17'),

  {
    provide: IMAGE_CONFIG,
    useValue: {
      placeholderResolution: 40,
    }
  },
  ],
  template: `
  <h3>Remote images</h3>
@for (img of remoteImages; track $index) {
  <div style="padding-bottom: 900px">
    <img
      width="800"
      height="590"
      [ngSrc]="img"
      placeholder
      [placeholderConfig]="{blur:false}"
      [priority]="$index ===0"
      ngSrcset="200w, 700w, 900w"
    />
  </div>
}
  `,
  styles: ``
})
export class RemoteImageComponent {
  remoteImages = ['jcuh90sdncxwugdsqh40', 'qowugcszjxcdixvalvcp', 'err9wujrz1epkrhjbjtz', 'fypu0o7ea3ssvu4m97uh']
}




