export class PortfolioEntity {

    constructor(
        public name: string,
        public ticker: string,
        public qty: number,
        public avgCost: number,
        public totalCost: number,
        public open: number,
        public high: number,
        public low: number,
        public last: number,
        public change: number,
        public marketVal: number,
        public isChangeNeg: boolean,
        public isChangePos: boolean
    ) { }
}

export class PortfolioInfo {
    ticker: string;
    name: string;
    qty: number;
    totalCost: number;
}