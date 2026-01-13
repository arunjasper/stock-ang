import {
    signalStore,
    withState,
    withComputed,
    withMethods,
    patchState,
    withProps,
    withHooks
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { inject } from '@angular/core';
import { computed } from '@angular/core';
import { debounceTime, distinctUntilChanged, EMPTY, pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import { TickerSummary as TickerSummary } from '../models/TickerSummary';
import { TickerCurrentPriceDetails as TickerCurrentPriceDetails } from '../models/TickerCurrentPriceDetails';
import { TickerSearchResult, InSearchResponse } from '../models/TickerSearchResult';
import { StockDetailsService } from '../services/stock-details.service';
import { NewsEntity } from '../models/NewsEntity';
import { DailyChart } from '../models/DailyChart';
import { HistChart } from '../models/HistChart';

// Define the state interface for media data
export interface TickerState {
    selectedTicker?: string;
    tickerSummary: TickerSummary;
    tickerCurrentPriceDetails: TickerCurrentPriceDetails;
    query: string;
    companySearchResult: TickerSearchResult[];
    companyNews: NewsEntity[];
    dailyChart: DailyChart[];
    historyChart: HistChart[];
    isLoading: boolean;
    error: string | undefined;
}

// Define the initial state
const initialState: TickerState = {
    selectedTicker: undefined,
    tickerSummary: undefined,
    tickerCurrentPriceDetails: undefined,
    query: '',
    companySearchResult: [],
    companyNews: [],
    dailyChart: [],
    historyChart: [],
    isLoading: false,
    error: undefined,
};
export const Store = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withProps((store) => ({
        stockDetailsService: inject(StockDetailsService),
    })),
    withComputed(({ companySearchResult }) => ({
        resultCount: computed(() => companySearchResult().length),
    })),
    withMethods((store) => ({
        clearState() {
            patchState(store, initialState);
        },
        updateQuery(query: string) {
            if (query && query.length > 2)
                patchState(store, { query });
        },
        async updateSelectedTicker(selectedTicker: string) {
            patchState(store, { selectedTicker });
            this.loadTickerSummary(selectedTicker);
            await this.loadTickerPrice(selectedTicker);
            this.loadDailyChartDetails(selectedTicker);
        },

        loadByQuery: rxMethod<string>(
            pipe(
                debounceTime(300),
                distinctUntilChanged(),
                tap(() => patchState(store, { isLoading: true })),
                switchMap((query) => {
                    if (!query)
                        return EMPTY
                    return store.stockDetailsService.search({ name: query }).pipe(
                        tapResponse({
                            next: (response: InSearchResponse) => patchState(store, {
                                companySearchResult: response.results,
                            }),
                            error: () => patchState(store, {
                                isLoading: false,
                                error: 'Failed to load users.',
                            }),
                            finalize: () => patchState(store, { isLoading: false }),
                        }),
                    );
                }),
            ),
        ),
        async loadTickerSummary(ticker): Promise<void> {
            patchState(store, { isLoading: true });
            const response = await store.stockDetailsService.getTickerSummary(ticker).toPromise();
            if (response) {
                patchState(store, {
                    tickerSummary: response.results,
                    isLoading: false,
                });
            }
        },
        async loadTickerPrice(ticker): Promise<void> {
            patchState(store, { isLoading: true });
            const response = await store.stockDetailsService.getTickerPrice(ticker).toPromise();
            if (response) {
                patchState(store, {
                    tickerCurrentPriceDetails: response.results,
                    isLoading: false,
                });
            }
        },
        async loadDailyChartDetails(ticker): Promise<void> {
            patchState(store, { isLoading: true });
            const response = await store.stockDetailsService.getDailyChartDetails(ticker, this.tickerCurrentPriceDetails().timestamp.slice(0, 10)).toPromise();
            if (response) {
                patchState(store, {
                    dailyChart: response.results,
                    isLoading: false,
                });
            }
        },
        async loadHistoryChartDetails(ticker): Promise<void> {
            patchState(store, { isLoading: true });
            const dateString = Date.now().toString().slice(0, 10); // 'YYYY-MM-DD'];
            const response = await store.stockDetailsService.getHistoryChartDetails(ticker).toPromise();
            if (response) {
                patchState(store, {
                    historyChart: response.results,
                    isLoading: false,
                });
            }
        },
        async loadCompanyNews(ticker): Promise<void> {
            patchState(store, { isLoading: true });
            const response = await store.stockDetailsService.getNewsDetails(ticker).toPromise();
            if (response) {
                patchState(store, {
                    companyNews: response.results,
                    isLoading: false,
                });
            }
        }
    })),
    withHooks({
        onInit({ loadByQuery, query }) {
            loadByQuery(query);
        },
    })
);