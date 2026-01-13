import { Component, inject, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { TickerSummary, SummaryResponse } from '../../models/TickerSummary';
import { TickerCurrentPriceDetails, CurrentPriceResponse } from '../../models/TickerCurrentPriceDetails';
import { StockDetailsService } from '../../services/stock-details.service';
import { Trade } from '../../components/trade/trade';
import { DecimalPipe, NgClass } from '@angular/common';
import { PortfolioEntity, PortfolioInfo } from '../../models/PortfolioEntity';
import { LocalStorageService } from '../../services/local-storage.service';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.html',
  imports: [Trade, DecimalPipe, NgClass],
  styleUrls: ['./portfolio.scss']
})
export class Portfolio implements OnInit {
  detailService = inject(StockDetailsService);
  localStorageService = inject(LocalStorageService);

  isLoading = true;
  isPortfolioEmpty = true;
  portfolioList: PortfolioInfo[] = [];
  portfolioEntityList: PortfolioEntity[] = [];
  tickerCurrentPriceList: TickerCurrentPriceDetails[] = [];

  ngOnInit(): void {
    this.updateData(-1);
  }

  updateData(index: number) {
    this.portfolioList = this.localStorageService.getItem("portfolio") || [];
    if (this.portfolioList.length > 0) {
      this.isPortfolioEmpty = false;
      let portfolioListkeys = (this.portfolioList).map(item => item.ticker);

      this.detailService.getListOfTickerSummary(portfolioListkeys, 'price').subscribe(res => {
        this.tickerCurrentPriceList = res.results.map((item: TickerCurrentPriceDetails) => item);
        this.updateDisplayData();
        this.isLoading = false;
      })
    } else {
      this.isPortfolioEmpty = true;
    }
  }

  updateDisplayData() {
    // Update display data based on the combined watch list and price data
    let qty = 0;
    let avgCost = 0;
    let totalCost = 0;
    let change = 0;


    this.portfolioEntityList = [];
    for (var i = 0; i < this.tickerCurrentPriceList.length; i++) {
      let pf = this.portfolioList.find(item => item.ticker === this.tickerCurrentPriceList[i].ticker)
      if (pf) {
        qty = pf.qty;
        totalCost = pf.totalCost;
        avgCost = totalCost / qty;
        change = +(this.tickerCurrentPriceList[i].last || this.tickerCurrentPriceList[i].tngoLast - avgCost).toFixed(3);

        this.portfolioEntityList.push({
          name: pf.name,
          ticker: this.tickerCurrentPriceList[i].ticker,
          qty: qty,
          totalCost: totalCost,
          avgCost: +avgCost.toFixed(3),
          //  change: change,
          marketVal: +(this.tickerCurrentPriceList[i].last || this.tickerCurrentPriceList[i].tngoLast * qty).toFixed(3),
          //   isChangeNeg: change < 0,
          //  isChangePos: change > 0,
          last: this.tickerCurrentPriceList[i].last || this.tickerCurrentPriceList[i].tngoLast,
          change: this.tickerCurrentPriceList[i].change,
          isChangeNeg: this.tickerCurrentPriceList[i].change < 0,
          isChangePos: this.tickerCurrentPriceList[i].change > 0,
          open: this.tickerCurrentPriceList[i].open,
          high: this.tickerCurrentPriceList[i].high,
          low: this.tickerCurrentPriceList[i].low,
        });
      }
    }
  }


  updateDisplay1(index: number) {

    let qty = 0;
    let avgCost = 0;
    let totalCost = 0;
    let change = 0;
    let name;

    if (index != -1) {
      this.portfolioEntityList.splice(index, 1);
    }

    for (var i = 0; i < this.tickerCurrentPriceList.length; i++) {

      qty = this.portfolioList[this.tickerCurrentPriceList[i].ticker][0];
      totalCost = this.portfolioList[this.tickerCurrentPriceList[i].ticker][1];
      avgCost = totalCost / qty;
      change = +(this.tickerCurrentPriceList[i].last - avgCost).toFixed(3);
      name = this.portfolioList[this.tickerCurrentPriceList[i].ticker][2];

      if (this.portfolioEntityList.length == this.tickerCurrentPriceList.length) {
        this.portfolioEntityList[i].last = this.tickerCurrentPriceList[i].last || this.tickerCurrentPriceList[i].tngoLast;
        this.portfolioEntityList[i].qty = qty;
        this.portfolioEntityList[i].totalCost = totalCost;
        this.portfolioEntityList[i].avgCost = +avgCost.toFixed(3);
        this.portfolioEntityList[i].change = change;
        this.portfolioEntityList[i].marketVal = +(this.tickerCurrentPriceList[i].last * qty).toFixed(3);
        this.portfolioEntityList[i].isChangeNeg = change < 0;
        this.portfolioEntityList[i].isChangePos = change > 0;
      } else {

        this.portfolioEntityList.push({
          name: name,
          ticker: this.tickerCurrentPriceList[i].ticker,
          last: this.tickerCurrentPriceList[i].last || this.tickerCurrentPriceList[i].tngoLast,
          qty: qty,
          totalCost: totalCost,
          avgCost: +avgCost.toFixed(3),
          change: change,
          marketVal: +(this.tickerCurrentPriceList[i].last * qty).toFixed(3),
          isChangeNeg: change < 0,
          isChangePos: change > 0,
          open: this.tickerCurrentPriceList[i].open,
          high: this.tickerCurrentPriceList[i].high,
          low: this.tickerCurrentPriceList[i].low,
        });
      }
    }
  }
}
