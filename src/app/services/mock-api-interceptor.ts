import { HttpInterceptorFn, HttpResponse, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ticker_search_results } from '../../mock-data/ticker-search-result.json';
import { price } from '../../mock-data/price.json'
import { price_multi } from '../../mock-data/price-multi.json'
import { detail } from '../../mock-data/detail.json'
import { chart_daily } from '../../mock-data/chart-daily.json'
import { historical } from '../../mock-data/historical.json'
import { news } from '../../mock-data/news.json'

export const mockApiInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {

/*
    if (req.url.includes('api/stocks/detail') && req.method === 'GET') {
        console.log('Intercepted stock detail request, returning mock data.');
        return of(new HttpResponse({ status: 200, body: detail }));
    }
    else if (req.url.includes('api/stocks/search/') && req.method === 'GET') {
        console.log('Intercepted stocks search request, returning mock data.');
        return of(new HttpResponse({ status: 200, body: ticker_search_results }));
    }
    else if (req.url.includes('api/stocks/price/multi') && req.method === 'GET') {
        console.log('Intercepted multiple stocks price list request, returning mock data.');
        return of(new HttpResponse({ status: 200, body: price_multi }));
    }
    else if (req.url.includes('api/stocks/price/') && req.method === 'GET') {
        console.log('Intercepted single stock price list request, returning mock data.');
        return of(new HttpResponse({ status: 200, body: price }));
    }
    else if (req.url.includes('api/stocks/chart/daily') && req.method === 'GET') {
        console.log('Intercepted stocks daily chart request, returning mock data.');
        return of(new HttpResponse({ status: 200, body: chart_daily }));
    }
    else if (req.url.includes('api/stocks/chart/historical') && req.method === 'GET') {
        console.log('Intercepted stocks history chart request, returning mock data.');
        return of(new HttpResponse({ status: 200, body: historical }));
    }
    else if (req.url.includes('/api/news') && req.method === 'GET') {
        console.log('Intercepted stocks news request, returning mock data.');
        return of(new HttpResponse({ status: 200, body: news }));
    } */

    // Pass through all other requests to the actual backend
    return next(req);
};