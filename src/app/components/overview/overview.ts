import { Component, inject, OnInit } from '@angular/core';
import { Trade } from '../trade/trade';
import { TickerSummary } from '../../models/TickerSummary';
import { TickerCurrentPriceDetails } from '../../models/TickerCurrentPriceDetails';
import { DatePipe, NgClass } from '@angular/common';
import { StockDetailsService } from '../../services/stock-details.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { Store } from '../../store/store';
import { WatchListInfo, WatchListEntity } from '../../models/WatchlistEntity';
import { ToastService } from '../../shared/ui/toast/toast.service';
import { StockPrice } from "../stock-price/stock-price";
import { StockDetail } from "../stock-detail/stock-detail";

@Component({
  selector: 'app-overview',
  imports: [Trade, DatePipe, NgClass, StockPrice, StockDetail],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
})
export class Overview implements OnInit {
  //detailService = inject(StockDetailsService);
  localStorageService = inject(LocalStorageService);
  toastService = inject(ToastService)
  store = inject(Store);
  //tickerSummary = this.store.tickerSummary();
  //tickerCurrentPriceDetails = this.store.tickerCurrentPriceDetails();
  //companyDetails: CompanyDetails[] = [];
  //companyPrice: CompanyPrice[] = [];

  // ticker: string = '';
  isLoading = true;
  isPositive = true;
  isError = false;
  isAddedToFav = false;

  ngOnInit() {
    this.isPositive = this.store.tickerCurrentPriceDetails().change > 0 ? true : false;
  }

  toggleWatchList() {
    if (this.isAddedToFav) {
      let watchList: WatchListEntity[] = this.localStorageService.getItem("watchList");
      delete watchList[this.store.tickerSummary().ticker];
      this.localStorageService.setItem("watchList", watchList);
      this.isAddedToFav = false;
      // this.toastService.show(this.isAddedToFav, this.store.tickerSummary().ticker);
    } else {
      let watchList = this.localStorageService.getItem("watchList");
      watchList[this.store.tickerSummary().ticker] = this.store.tickerSummary().name;
      this.localStorageService.setItem("watchList", watchList);
      this.isAddedToFav = true;
      // this.toastService.show(this.isAddedToFav, this.store.tickerSummary().ticker);
    }
  }

  addToWatchList() {
    let watchList: WatchListInfo[] = this.localStorageService.getItem("watchList") || [];
    if (!watchList.some(item => item.ticker === this.store.tickerSummary().ticker)) {
      watchList.push({ ticker: this.store.tickerSummary().ticker, name: this.store.tickerSummary().name });
      this.localStorageService.setItem("watchList", watchList);
    }
    this.isAddedToFav = true;
    this.toastService.show('Ticker added to watch list successfully', 'success');
  }

  removeFromWatchList() {

    let watchList: string[] = this.localStorageService.getItem("watchList");
    if (watchList && watchList.length > 0 && watchList[this.store.tickerSummary().ticker]) {
      delete watchList[this.store.tickerSummary().ticker];
      this.localStorageService.setItem("watchList", watchList);
      this.isAddedToFav = false;
      this.toastService.show('Ticker was removed from the Watch list', 'error');
    } else {
      let watchList = this.localStorageService.getItem("watchList");
      watchList[this.store.tickerSummary().ticker] = this.store.tickerSummary().ticker;
      this.localStorageService.setItem("watchList", watchList);
      this.isAddedToFav = true;
      this.toastService.show('Ticker added to watch list successfully', 'success');
    }
  }

  addToPortfolio() {
    let portfolio: WatchListInfo[] = this.localStorageService.getItem("portfolio") || [];
    if (!portfolio.some(item => item.ticker === this.store.tickerSummary().ticker)) {
      portfolio.push({ ticker: this.store.tickerSummary().ticker, name: this.store.tickerSummary().name });
      this.localStorageService.setItem("portfolio", portfolio);
    }
  }
}
