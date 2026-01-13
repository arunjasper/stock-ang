import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import Highcharts from 'highcharts/esm/highcharts';
import { FormsModule } from '@angular/forms';
import { ChartConstructorType, HighchartsChartComponent, HighchartsChartDirective, providePartialHighcharts } from 'highcharts-angular';
import { StockDetailsService } from '../../services/stock-details.service';
import { HistChart } from '../../models/HistChart';

@Component({
  selector: 'app-stock-chart',
  templateUrl: './stock-chart.html',
  styleUrl: './stock-chart.scss',
  imports: [FormsModule, HighchartsChartComponent],
  providers: [
    providePartialHighcharts({
      modules: () => [import('highcharts/esm/highcharts-more').then(
        () => import('highcharts/esm/modules/stock').then(
          () => import('highcharts/esm/modules/accessibility').then(
            () => import('highcharts/esm/modules/exporting').then(
              () => import('highcharts/esm/indicators/indicators').then(
                () => import('highcharts/esm/indicators/volume-by-price')
              )))))],
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockChart implements OnInit {
  // starting values
  public updateDemo2 = false;
  public usedIndex = 0;
  public chartTitle = 'My chart'; // for init - change through titleChange

  // change in all places
  public titleChange(event: string): void {
    const v = event;
    this.chartTitle = v;

    this.charts.forEach(el => {
      el.title!.text = v;
    });

    // trigger ngOnChanges
    this.updateDemo2 = true;
  }

  public charts: Highcharts.Options[] = [
    {
      title: { text: this.chartTitle },
      subtitle: { text: '1st data set' },
      plotOptions: {
        series: {
          pointStart: Date.now(),
          pointInterval: 86400000, // 1 day
        },
      },
      series: [
        {
          type: 'line',
          data: [11, 2, 3],
          threshold: 5,
          negativeColor: 'red',
        },
        {
          type: 'candlestick',

          data: [
            [0, 15, -6, 7],
            [7, 12, -1, 3],
            [3, 10, -3, 3],
          ],
        },
      ],
    },
    {
      title: { text: this.chartTitle },
      subtitle: { text: '2nd data set' },
      series: [
        {
          type: 'column',
          data: [4, 3, -12],
          threshold: -10,
        },
        {
          type: 'ohlc',
          data: [
            [0, 15, -6, 7],
            [7, 12, -1, 3],
            [3, 10, -3, 3],
          ],
        },
      ],
    },
    {
      title: { text: this.chartTitle },
      subtitle: { text: '3rd data set' },
      series: [
        {
          type: 'scatter',
          data: [1, 2, 3, 4, 5],
        },
        {
          type: 'areaspline',
          data: [5, 11, 3, 6, 0],
        },
      ],
    },
  ];

  public chartInstance(chart: Highcharts.Chart): void {
    console.log('some variables: ', chart, this.charts);
  }

  onClick(i: number) {
    this.usedIndex = i;
    this.titleChange(this.chartTitle);
  }

  detailService = inject(StockDetailsService);
  ticker: string = 'AAPL';
  ngOnInit(): void {
    this.detailService.getHistoryChartDetails(this.ticker).subscribe(res => {
      this.histChart = res.results;
      this.updateHistChart();
    });
  }

  highcharts = Highcharts;
  chartOptions: Highcharts.Options = {}
  histChart: HistChart[] = [];
  updateFromInput = false;
  histData = {
    'volumne': [] as any[],
    'ohlc': [] as any[],
  };

  HighchartsHist: ChartConstructorType = 'stockChart';
  chartOptionsHist: Highcharts.Options = {
    rangeSelector: {
      selected: 2,
    },

    title: {
      text: ''
    },

    subtitle: {
      text: 'With SMA and Volume by Price technical indicators'
    },

    yAxis: [{
      startOnTick: false,
      endOnTick: false,
      labels: {
        align: 'right',
        x: -3
      },
      title: {
        text: 'OHLC'
      },
      height: '60%',
      lineWidth: 2,
      resize: {
        enabled: true
      }
    }, {
      labels: {
        align: 'right',
        x: -3
      },
      title: {
        text: 'Volume'
      },
      top: '65%',
      height: '35%',
      offset: 0,
      lineWidth: 2
    }],

    tooltip: {
      split: true
    },

    plotOptions: {
      series: {
        dataGrouping: {
          units: [
            ['day', [1]],
            ['week', [1]],
            ['month', [1]],
            ['year', null]
          ],
          groupPixelWidth: 20
        }
      }
    },

    series: [{
      type: 'candlestick',
      name: '',
      id: 'candle',
      zIndex: 2,
      data: [
        [0, 0, 0, 0, 0],
      ]
    }, {
      type: 'column',
      name: 'Volume',
      id: 'volume',
      data: [
        [1539907200000, 2278720],
      ],
      yAxis: 1
    }, {
      type: 'vbp',
      linkedTo: 'candle',
      params: {
        volumeSeriesID: 'volume'
      },
      dataLabels: {
        enabled: false
      },
      zoneLines: {
        enabled: false
      }
    }, {
      type: 'sma',
      linkedTo: 'candle',
      zIndex: 1,
      marker: {
        enabled: false
      }
    }]
  }

  updateHistChart() {
    for (var i = 0; i < this.histChart.length; i++) {
      this.histData.ohlc.push([
        this.histChart[i].date, this.histChart[i].open,
        this.histChart[i].high, this.histChart[i].low, this.histChart[i].close
      ]);
      this.histData.volumne.push([this.histChart[i].date, this.histChart[i].volume]);
    }
    (this.chartOptionsHist.series![0] as any)['data'] = this.histData.ohlc;
    (this.chartOptionsHist.series![1] as any)['data'] = this.histData.volumne;
    (this.chartOptionsHist.series![0] as any)['name'] = this.ticker;
    (this.chartOptionsHist.title as any)['text'] = '<h2>' + this.ticker + ' Historical</h2>';
    this.updateFromInput = true;
  }
}