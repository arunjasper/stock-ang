import { Component } from '@angular/core';
import { HighchartsChartDirective, providePartialHighcharts } from 'highcharts-angular';

@Component({
  selector: 'app-chart',
  template: ` <div highchartsChart [options]="chartOptions" class="chart"></div> `,
  styles: [
    `
      .chart {
        width: 100%;
        height: 400px;
        display: block;
      }
    `,
  ],
  imports: [HighchartsChartDirective],
 // providers: [providePartialHighcharts({ modules: () => [import('highcharts/esm/modules/stock')] })],
})
export class Chart {
  chartOptions: Highcharts.Options = {
    series: [
      {
        data: [1, 2, 3],
        type: 'line',
      },
    ],
  };
}