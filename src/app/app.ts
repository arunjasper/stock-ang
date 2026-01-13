import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { TickerSearch } from "./components/ticker-search/ticker-search";
import { Toast } from "./shared/ui/toast/toast";
import { ToastService } from './shared/ui/toast/toast.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive, TickerSearch, Toast],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  toastService = inject(ToastService);
  toastMessage = signal<any | null>(null);

  constructor() {
    this.toastMessage = this.toastService.toast$;
  }
}
