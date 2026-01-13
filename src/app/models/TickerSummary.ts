export class TickerSummary {

    constructor(
        public ticker: string, 
        public name: string,
        public description: string,
        public startDate: string,
        public exchangeCode: string) {

    }
}

export interface SummaryResponse {
    results: TickerSummary;
    success: boolean;
}