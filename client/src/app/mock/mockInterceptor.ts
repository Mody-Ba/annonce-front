import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { delay, Observable, of } from "rxjs";
import { UserMockService } from "./userMockService";

@Injectable()
export class MockInterceptor implements HttpInterceptor{

    constructor(
        private userMockService: UserMockService
    ) {}
    
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        var res : HttpResponse<any> | undefined;
        console.log(req.url);
        if(req.url.startsWith('http://localhost:4200/api/users'))
            res = this.userMockService.handle(req);
        
        if(res)
            return of(res).pipe(delay(500))
        return next.handle(req);
    }

}