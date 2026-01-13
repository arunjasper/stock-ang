import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { TickerSearchResult } from '../../models/TickerSearchResult';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Store } from '../../store/store';

@Component({
  selector: 'app-ticker-search',
  templateUrl: './ticker-search.html',
  styleUrls: ['./ticker-search.scss'],
  imports: [ReactiveFormsModule, MatAutocompleteModule, MatFormFieldModule, MatProgressSpinner],
})
export class TickerSearch implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  readonly store = inject(Store);
  companySResults: TickerSearchResult[] = [];
  searchForm: FormGroup = {} as FormGroup;
  isLoading = false;
  destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.searchForm = this.fb.group({
      userInput: null
    })
  }

  displayFn(company: TickerSearchResult) {
    if (company) {
      return company.ticker;
    }
    return '';
  }

  onSelect(company: TickerSearchResult) {
    this.store.clearState();
    this.store.updateSelectedTicker(company.ticker);
    this.router.navigateByUrl('');
  }

  onSubmit(tickerVal: string) {
    if (tickerVal.length == 0) {
      return;
    }
  }

}
