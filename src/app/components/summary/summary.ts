import { Component, effect, inject, OnInit } from '@angular/core';
import { Store } from '../../store/store';
import { ChartConstructorType, HighchartsChartComponent } from "highcharts-angular";
import { StockDetailsService } from '../../services/stock-details.service';
import { DailyChart } from '../../models/DailyChart';

@Component({
  selector: 'app-summary',
  imports: [HighchartsChartComponent],
  templateUrl: './summary.html',
  styleUrl: './summary.scss',
})
export class Summary {
  store = inject(Store);
  detailService = inject(StockDetailsService)
  updateFlag = false;
  isLoading = false;
  isChangePos = false;
  isChangeNeg = false;
  // High charts initialization
  dailyChart: DailyChart[] = [];
  HighchartsDaily: ChartConstructorType = 'stockChart';
  chartConstructor: string = 'chart'; // optional string, defaults to 'chart'
  chartOptionsDaily: Highcharts.Options = {

    time: {
      // timezone: 'America/Los_Angeles',
      timezoneOffset: 8 * 60
      // useUTC: false
    },

    navigator: {

      series: [{
        /* fillOpacity: 0.05, */
        fillOpacity: 1.0,
        color: '',
      }]
    },

    series: [
      {
        type: 'spline',
        data: [],
        tooltip: {
          valueDecimals: 2
        }
      }
    ],
    rangeSelector: {
      enabled: true,
      selected: 2
    },
    title: {
      useHTML: true,
    },
  }



  constructor() {
    /* if (this.store.selectedTicker())
       this.store.loadCompanyDetails(this.store.selectedTicker());  */

   // this.updateFlag = true;
    effect(() => {
      const dailyChartData = this.store.dailyChart();
      this.isLoading = this.store.isLoading();
      const companyPriceData = this.store.tickerCurrentPriceDetails();

      if (companyPriceData) {
        this.isChangeNeg = companyPriceData.change < 0;
        this.isChangePos = companyPriceData.change > 0;
      }
      if (dailyChartData.length > 0) {
        this.dailyChart = dailyChartData;
        this.updateDailyChart();
        this.isLoading = false;
        this.updateFlag = true;
      }
    });
  }

  updateDailyChart() {
    for (var i = 0; i < this.dailyChart.length; i++) {
      this.dailyChart[i] = [new Date(this.dailyChart[i].date).getTime(), this.dailyChart[i].close] as any
    }
    (this.chartOptionsDaily.series![0] as any)['data'] = this.dailyChart;
    (this.chartOptionsDaily.series![0] as any)['name'] = this.store.selectedTicker();
    (this.chartOptionsDaily.title as any)['text'] = '<h2>' + this.store.selectedTicker() + '</h2>';
    if (this.isChangeNeg) {
      (this.chartOptionsDaily.series![0] as any).color = 'red';
      (this.chartOptionsDaily.navigator!.series![0] as any).color = 'red';
    } else if (this.isChangePos) {
      (this.chartOptionsDaily.series![0] as any).color = 'green';
      (this.chartOptionsDaily.navigator!.series![0] as any).color = 'green';
    } else {
      (this.chartOptionsDaily.series![0] as any).color = 'black';
      (this.chartOptionsDaily.navigator!.series![0] as any).color = 'black';
    }
  }
}



