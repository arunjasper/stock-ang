import { Component, EventEmitter, inject, OnInit, Output, input, computed, linkedSignal, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TickerCurrentPriceDetails } from '../../models/TickerCurrentPriceDetails';
import { TickerSummary } from '../../models/TickerSummary';
import { LocalStorageService } from '../../services/local-storage.service';
import { ToastService } from '../../shared/ui/toast/toast.service';
import { StockDetailsService } from '../../services/stock-details.service';
import { WatchListInfo } from '../../models/WatchlistEntity';
import { PortfolioEntity, PortfolioInfo } from '../../models/PortfolioEntity';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trade',
  templateUrl: './trade.html',
  styleUrls: ['./trade.scss'],
  imports: [FormsModule]
})
export class Trade {

  detailService = inject(StockDetailsService);
  isWatchListEmpty = true;
  tickerSummaryList: TickerSummary[] = [];
  tickerCurrentPriceList: TickerCurrentPriceDetails[] = [];
  //portfolioList: PortfolioEntity[] = [];

  isLoading = true;

  readonly tickerCurrentPriceDetails = input<TickerCurrentPriceDetails>();
  readonly tickerSummary = input<TickerSummary>();
  readonly isBuy = input<boolean>(false);
  readonly idx = input<number>(0);
  readonly buttonPortfolio = input<boolean>(false);
  @Output() itemBuyEvent = new EventEmitter<number>();

  toastService = inject(ToastService);
  modalService = inject(NgbModal);
  localStorageService = inject(LocalStorageService);

  qty = signal(0);
  total = signal(0);


  isDisabled = true;

  open(content: any) {
    this.isDisabled = true;
    this.qty.set(0);
    // this.total = 0;
    this.modalService.open(content);
  }


  onKey() {

    let total = parseFloat((this.qty() * (this.tickerCurrentPriceDetails().last || this.tickerCurrentPriceDetails().tngoLast)).toFixed(2));

    this.total.set(total)
    this.isDisabled = true;
    if (this.qty() > 0) {
      this.isDisabled = false;
    }
    // if the modal is for sell
    if (!this.isBuy()) {
      let portfolioList: PortfolioInfo[] = this.localStorageService.getItem("portfolio") || [];
      let pf = portfolioList.find(item => item.ticker === this.tickerSummary().ticker)

      let totqty = pf.qty;
      if (this.qty() > totqty) {
        this.isDisabled = true;
      }
    }
    //  this.total = parseFloat((qty * this.tickerCurrentPriceDetails().last || this.tickerCurrentPriceDetails().tngoLast).toFixed(2))
   // console.log(this.total())
  }


  buy() {
    let portfolioList: PortfolioInfo[] = this.localStorageService.getItem("portfolio") || [];
   // console.log(this.tickerCurrentPriceDetails().ticker)
    let pf = portfolioList.find(item => item.ticker === this.tickerCurrentPriceDetails().ticker)
    if (pf) {
      let updatePortfolioList = portfolioList.map(item => {
        if (item.ticker === this.tickerCurrentPriceDetails().ticker) {
          var totQty = this.qty() + pf.qty;
          var totCost = parseFloat((this.tickerCurrentPriceDetails().last || this.tickerCurrentPriceDetails().tngoLast * this.qty()).toFixed(2));
          return { ...item, qty: totQty, totalCost: totCost }
        }
        return item;
      })
      this.localStorageService.setItem("portfolio", updatePortfolioList);
      this.toastService.show(`${this.tickerCurrentPriceDetails().ticker} was added to the portfolio`, 'success');
      // this.total = totCost;
    } else {
      portfolioList.push({ ticker: this.tickerSummary().ticker, name: this.tickerSummary().name, qty: this.qty(), totalCost: this.total() });
      this.localStorageService.setItem("portfolio", portfolioList);
      this.toastService.show(`${this.tickerCurrentPriceDetails().ticker} was added to the portfolio`, 'success');
    }
  }

  sell() {
    var portfolio = this.localStorageService.getItem("portfolio");
    var totQty = parseFloat(portfolio[this.tickerCurrentPriceDetails().ticker][0]) - this.qty();
    var totCost;
    var totbought = this.qty() * parseFloat(portfolio[this.tickerCurrentPriceDetails().ticker][1]) / parseFloat(portfolio[this.tickerCurrentPriceDetails().ticker][0])
    var name = portfolio[this.tickerCurrentPriceDetails().ticker][2]
    let i = -1;
    totCost = parseFloat((parseFloat(portfolio[this.tickerCurrentPriceDetails().ticker][1]) - totbought).toFixed(2));
    portfolio[this.tickerCurrentPriceDetails().ticker] = [totQty, totCost, name];
    if (totQty <= 0) {
      delete portfolio[this.tickerCurrentPriceDetails().ticker];
      i = this.idx();
    }
    this.localStorageService.setItem("portfolio", portfolio);
    this.itemBuyEvent.emit(i);
  }
}
