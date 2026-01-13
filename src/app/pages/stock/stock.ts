import { Component, inject, OnInit } from '@angular/core';
import { Summary } from "../../components/summary/summary";
import { Store } from '../../store/store';
import { News } from "../../components/news/news";
import { StockChart } from "../../components/stock-chart/stock-chart";
import { Overview } from "../../components/overview/overview";

@Component({
  selector: 'app-stock',
  imports: [Summary, News, StockChart, Overview],
  templateUrl: './stock.html',
  styleUrl: './stock.scss',
})
export class Stock implements OnInit {
  store = inject(Store);

  ngOnInit() {
    this.store.clearState();
  }

}
