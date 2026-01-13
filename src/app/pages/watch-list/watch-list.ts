import { Component, inject, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { StockDetailsService } from '../../services/stock-details.service';
import { TickerSummary } from '../../models/TickerSummary';
import { TickerCurrentPriceDetails, CurrentPriceResponse } from '../../models/TickerCurrentPriceDetails';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WatchListInfo, WatchListEntity } from '../../models/WatchlistEntity';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LocalStorageService } from '../../services/local-storage.service';
import { StockPrice } from "../../components/stock-price/stock-price";
import { StockDetail } from "../../components/stock-detail/stock-detail";

@Component({
  selector: 'app-watch-list',
  templateUrl: './watch-list.html',//
  styleUrls: ['./watch-list.scss'],
  imports: [NgClass, RouterLink, MatProgressSpinnerModule, StockPrice],
})
export class WatchList implements OnInit {

  detailService = inject(StockDetailsService);
  localStorageService = inject(LocalStorageService);
  isWatchListEmpty = true;
  watchList: WatchListInfo[] = [];
  tickerSummaryList: TickerSummary[] = [];
  tickerCurrentPriceList: TickerCurrentPriceDetails[] = [];
  watchEntityList: WatchListEntity[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.updateData();
  }

  updateData() {
    this.watchList = this.localStorageService.getItem("watchList") || [];
    if (this.watchList.length > 0) {
      this.isWatchListEmpty = false;
      let watchListKeys = (this.watchList).map(item => item.ticker);
      console.log(watchListKeys)
      this.detailService.getListOfTickerSummary(watchListKeys, 'price').subscribe(res => {
        this.tickerCurrentPriceList = res.results.map((item: TickerCurrentPriceDetails) => item);
        this.updateDisplayData();
        this.isLoading = false;
      })
    } else {
      this.isWatchListEmpty = true;
    }
  }

  updateDisplayData() {
    // Update display data based on the combined watch list and price data
    this.watchEntityList = [];
    for (var i = 0; i < this.tickerCurrentPriceList.length; i++) {
      this.watchEntityList.push({
        name: this.watchList[i].name,
        ticker: this.tickerCurrentPriceList[i].ticker,
        last: this.tickerCurrentPriceList[i].last || this.tickerCurrentPriceList[i].tngoLast,
        change: this.tickerCurrentPriceList[i].change,
        perChange: this.tickerCurrentPriceList[i].perChange,
        isChangeNeg: this.tickerCurrentPriceList[i].change < 0,
        isChangePos: this.tickerCurrentPriceList[i].change > 0,
        open: this.tickerCurrentPriceList[i].open,
        high: this.tickerCurrentPriceList[i].high,
        low: this.tickerCurrentPriceList[i].low,
      });
    }
    console.log(this.watchEntityList)
  }

  updateDisplayData1() {
    for (var i = 0; i < this.tickerCurrentPriceList.length; i++) {
      if (this.watchEntityList.length == this.tickerCurrentPriceList.length) {
        this.watchEntityList[i].last = this.watchList[this.tickerCurrentPriceList[i].ticker];
        this.watchEntityList[i].name = this.watchList[this.tickerCurrentPriceList[i].ticker];
        this.watchEntityList[i].ticker = this.tickerCurrentPriceList[i].ticker;
        this.watchEntityList[i].last = this.tickerCurrentPriceList[i].last;
        this.watchEntityList[i].change = this.tickerCurrentPriceList[i].change;
        this.watchEntityList[i].perChange = this.tickerCurrentPriceList[i].perChange;
        this.watchEntityList[i].isChangeNeg = this.tickerCurrentPriceList[i].change < 0;
        this.watchEntityList[i].isChangePos = this.tickerCurrentPriceList[i].change > 0;
      } else {
        this.watchEntityList.push({
          name: this.watchList[this.tickerCurrentPriceList[i].ticker],
          ticker: this.tickerCurrentPriceList[i].ticker,
          last: this.tickerCurrentPriceList[i].last,
          change: this.tickerCurrentPriceList[i].change,
          perChange: this.tickerCurrentPriceList[i].perChange,
          isChangeNeg: this.tickerCurrentPriceList[i].change < 0,
          isChangePos: this.tickerCurrentPriceList[i].change > 0,
          open: this.tickerCurrentPriceList[i].open,
          high: this.tickerCurrentPriceList[i].high,
          low: this.tickerCurrentPriceList[i].low,
        });
      }
    }
  }

  removeFromWatchList(ticker: string, e: any) {
    let watchList: WatchListInfo[] = this.localStorageService.getItem("watchList");
    watchList = watchList.filter(item => item.ticker != ticker);
    this.localStorageService.setItem('watchList', [...watchList]);
    e.stopPropagation();  
    const filtered = this.watchEntityList.filter(item => item.ticker != ticker)
    this.watchEntityList = [...filtered]
    // this.updateData();
  }
}
