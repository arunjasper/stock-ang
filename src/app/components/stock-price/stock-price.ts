import { NgClass } from "@angular/common";
import { Component, input, computed } from "@angular/core";

@Component({
   selector: 'stock-price',
   templateUrl: './stock-price.html',
   styles: `
     .box-size{
        height:110px;
        width: 280px;
     }
     .pl-0{
        padding-left:0;
     }
     .pr-0{
        padding-right:0;
     }
    `,
   imports: [NgClass]
})
export class StockPrice {
   change = input<number>();
   last = input<number>();
   perChange = input<number>();
   positive = computed(() => this.change() > 0)
}