import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { TickerCurrentPriceDetails, CurrentPriceResponse, MultipleTickersPriceResponse } from '../models/TickerCurrentPriceDetails'
import { TickerSummary, SummaryResponse } from '../models/TickerSummary'
import { DailyChart, DailyChartResponse } from '../models/DailyChart';
import { NewsEntity, NewsResponse } from '../models/NewsEntity';
import { HistChart, HistChartResponse } from '../models/HistChart';
import { TickerSearchResult, InSearchResponse } from '../models/TickerSearchResult';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StockDetailsService {
  private http = inject(HttpClient);
  private stockURL = environment.stockURL;
  private newsURL = environment.newsURL;

  constructor() {
    if (environment.production) {
      console.log('Running in production mode');
    }
  }

  search(filter: { name: string } = { name: '' }): Observable<InSearchResponse> {
    return this.http.get<InSearchResponse>(`${this.stockURL}search/${filter.name} `)
      .pipe(
        tap((response: InSearchResponse) => {
          response.results = response.results.map((company: any) => new TickerSearchResult(company.ticker, company.name))
          return response;
        }));
  }

  getListOfTickerSummary(tickers: string[], route: string): Observable<MultipleTickersPriceResponse> {
    return this.http.get(this.stockURL + route + '/multi/' + tickers.join(','))
      .pipe(
        tap((res: any) => {
          if (!res.success) {
            res.results = [];
            return res;
          }
          res.results = res.results.map(
            (price: any) => new TickerCurrentPriceDetails(price.ticker, price.timestamp, price.last,
              price.prevClose, price.open, price.high, price.low, price.mid, price.tngoLast,
              price.volume, price.bidSize, price.bidPrice, price.askSize, price.askPrice));
          res.results.sort((a: any, b: any) => (a.ticker > b.ticker) ? 1 : -1)
          return res;
        }),
      )
  }

  public getTickerSummary(ticker: string): Observable<SummaryResponse> {
    return this.http.get<SummaryResponse>(this.stockURL + 'detail/' + ticker)
      .pipe(
        tap((res: SummaryResponse) => {
          if (!res.success) {
            res.results = undefined;
            return res;
          }
          res.results = new TickerSummary(res.results.ticker, res.results.name,
            res.results.description, res.results.startDate, res.results.exchangeCode);
          return res;
        }));
  }

  public getTickerPrice(ticker: string): Observable<CurrentPriceResponse> {
    return this.http.get<CurrentPriceResponse>(this.stockURL + 'price/' + ticker)
      .pipe(
        tap((res: CurrentPriceResponse) => {
          if (!res.success) {
            res.results = undefined;
            return res;
          }
          res.results = new TickerCurrentPriceDetails(res.results.ticker, res.results.timestamp, res.results.last,
            res.results.prevClose, res.results.open, res.results.high, res.results.low, res.results.mid, res.results.tngoLast,
            res.results.volume, res.results.bidSize, res.results.bidPrice, res.results.askSize, res.results.askPrice);
          return res;
        }));
  }

  public getDailyChartDetails(ticker: string, startDate: string): Observable<DailyChartResponse> {

    return this.http.get<DailyChartResponse>(this.stockURL + 'chart/daily/' + ticker + '/' + startDate)
      .pipe(
        tap((res: DailyChartResponse) => {
          res.results = res.results.map(
            chartData => new DailyChart(chartData.date, chartData.close));
          return res;
        }));
  }

  public getNewsDetails(ticker: string): Observable<NewsResponse> {
    return this.http.get<NewsResponse>(this.newsURL + ticker)
      .pipe(
        tap((res: NewsResponse) => {
          if (!res.success) {
            res.results = [];
            return res;
          }
          res.results = res.results.map(
            news => new NewsEntity(news.url, news.title, news.description, news.source,
              news.urlToImage, news.publishedAt));
          return res;
        }));
  }

  public getHistoryChartDetails(ticker: string): Observable<HistChartResponse> {
    return this.http.get<HistChartResponse>(this.stockURL + 'chart/historical/' + ticker)
      .pipe(
        tap((res: HistChartResponse) => {
          if (!res.success) {
            res.results = [];
            return res;
          }
          res.results = res.results.map(
            data => new HistChart(data.date, data.open, data.high, data.low, data.close, data.volume));
          return res;
        }));
  }
}
