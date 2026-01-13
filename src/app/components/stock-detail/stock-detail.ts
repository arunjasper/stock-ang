import { Component, input } from "@angular/core";

@Component({
   selector: 'stock-detail',
   templateUrl: './stock-detail.html',
   styles: `
     .box-size{
        height:120px;
        width: 190px;
     }
     .pl-0{
        padding-left:0;
     }
     .pr-0{
        padding-right:0;
     }
    `
})
export class StockDetail {
   ticker = input<string>();
   name = input<string>();
   exchange = input<string>();
   date = input<string>();
}