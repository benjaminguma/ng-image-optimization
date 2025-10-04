import { IMAGE_LOADER, ImageLoaderConfig, NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'local-and-remote-image',
  imports: [NgOptimizedImage],
  providers: [

    {
      provide: IMAGE_LOADER,
      useValue: (config: ImageLoaderConfig) => {
        if (config && config.loaderParams && config.loaderParams["local"]) {
          return "/" + config.src
        }
        const deliveryType = config.loaderParams && config.loaderParams['delivery_type'] || 'upload'
        let url = `https://res.cloudinary.com/dqydioa17/image/${deliveryType}`;

        if (config.loaderParams && config.loaderParams['tf']) {
          url += config.loaderParams['tf']
        }
        if (config.width) {
          url += `/w_${config.width}`
        }

        url += `/${config.src}`
        return url
      },
    },
  ],
  template: `


  <div style="padding-top: 50px">
        <h2>
     local image
    </h2>
  <img
    width="800"
    height="600"
    [ngSrc]="'8.jpg'"
    [loaderParams]="{local:true}"
  />
</div>

<div style="padding-top: 50px">
      <h2>
     remote image with effects
    </h2>
  <img
    width="800"
    height="600"
    [ngSrc]="'jcuh90sdncxwugdsqh40'"
    placeholder
    [loaderParams]="{tf:'/e_enhance'}"
  />
</div>

    <div style="padding-top: 50px">
          <h2>
     remote image with effects
    </h2>
  <img
    width="600"
    height="700"
    [ngSrc]="'https://upload.wikimedia.org/wikipedia/commons/1/13/Benedict_Cumberbatch_2011.png'"
    [loaderParams]="{delivery_type:'fetch',tf:'/e_vignette'}"
  />
</div>
  `,
  styles: ``
})
export class LocalAndRemoteImageComponent {

}
