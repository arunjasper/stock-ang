export class WatchListEntity {
    constructor(
        public name: string,
        public ticker: string,
        public open: number,
        public high: number,
        public low: number,
        public last: number,
        public change: number,
        public perChange: number,
        public isChangeNeg: boolean,
        public isChangePos: boolean
    ) { }
}

export class WatchListInfo {
    ticker: string;
    name: string;
}