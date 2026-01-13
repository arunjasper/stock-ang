import { Component, inject, input, OnInit } from '@angular/core';
import { NewsModal } from '../news-modal/news-modal';
import { NewsEntity } from '../../models/NewsEntity';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Store } from '../../store/store';

@Component({
  selector: 'app-news',
  imports: [NewsModal],
  templateUrl: './news.html',
  styleUrl: './news.scss',
})
export class News implements OnInit {
  //readonly companyNews = input<NewsEntity[]>([]);
  store = inject(Store);
  modalService = inject(NgbModal);
  currNews: NewsEntity;

  ngOnInit(): void {
    if (this.store.selectedTicker())
      this.store.loadCompanyNews(this.store.selectedTicker());
  }

  open(news: any, content: any) {
    this.currNews = news;
    this.modalService.open(content);
  }
}
