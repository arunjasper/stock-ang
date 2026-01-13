import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { provideHighcharts } from 'highcharts-angular';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { mockApiInterceptor } from './services/mock-api-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([mockApiInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideHighcharts({
      instance: () => import('highcharts/esm/highcharts').then(m => m.default),
    /*  options: {
        title: {
          style: {
            color: 'tomato',
          },
        },
        legend: {
          enabled: false,
        },
      },
      // The modules will work for all charts.
      modules: () => {
        return [
          import('highcharts/highstock'),
          import('highcharts/esm/highcharts-more'),
          import('highcharts/esm/indicators/volume-by-price'),
          import('highcharts/esm/modules/accessibility'),
          import('highcharts/esm/modules/exporting'),
          import('highcharts/esm/themes/sunset'),
          import('highcharts/esm/modules/stock'),
          import('highcharts/esm/indicators/indicators'),
        ];
      }, */
    }),
  ]
};
