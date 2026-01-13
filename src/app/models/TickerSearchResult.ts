import { NumberInput } from '@angular/cdk/coercion';

export class TickerSearchResult {
    constructor(public ticker: string, public name: string) {}
}

export interface InSearchResponse {
    total: Number;
    results: TickerSearchResult[];
}