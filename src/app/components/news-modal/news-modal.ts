import { Component, inject, input } from '@angular/core';
import { NewsEntity } from '../../models/NewsEntity';


@Component({
  selector: 'app-news-modal',
  imports: [],
  templateUrl: './news-modal.html',
  styleUrl: './news-modal.scss',
})
export class NewsModal {
  currNews = input<NewsEntity>();

  close() {

  }

}
