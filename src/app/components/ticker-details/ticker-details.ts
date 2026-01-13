import { Component, inject } from '@angular/core';
import { Trade } from '../trade/trade';
import { DatePipe, NgClass } from '@angular/common';
import { LocalStorageService } from '../../services/local-storage.service';
import { Store } from '../../store/store';
import { WatchListInfo, WatchListEntity } from '../../models/WatchlistEntity';
import { ToastService } from '../../shared/ui/toast/toast.service';

@Component({
  selector: 'app-ticker-details',
  imports: [Trade, DatePipe, NgClass],
  templateUrl: './ticker-details.html',
  styleUrl: './ticker-details.scss',
})
export class TickerDetails {
  localStorageService = inject(LocalStorageService);
  toastService = inject(ToastService)
  store = inject(Store);
  isLoading = true;
  isChangePos = false;
  isChangeNeg = false;
  isError = false;
  isAddedToFav = false;

  calculateClassesForPrice() {
    return {
      'positive': this.isChangePos,
      'negative': this.isChangeNeg
    };
  }

  toggleWatchList() {
    if (this.isAddedToFav) {
      let watchList: WatchListEntity[] = this.localStorageService.getItem("watchList");
      delete watchList[this.store.tickerSummary().ticker];
      this.localStorageService.setItem("watchList", watchList);
      this.isAddedToFav = false;
    } else {
      let watchList = this.localStorageService.getItem("watchList");
      watchList[this.store.tickerSummary().ticker] = this.store.tickerSummary().name;
      this.localStorageService.setItem("watchList", watchList);
      this.isAddedToFav = true;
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
