import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { delay, Observable, of } from "rxjs";
import { UserMockService } from "./userMockService";
import { PostMockService } from "./postMockService";
import { LocationMockService } from "./locationMockService";
import { AuthMockService } from "./authMockService";
import { MessageMockService } from "./messageMockService";

export interface MockService{
    handle(req: HttpRequest<any>) : HttpResponse<any>
}

@Injectable()
export class MockInterceptor implements HttpInterceptor{
    constructor(
        private userMockService: UserMockService,
        private postMockService: PostMockService,
        private locationMockService: LocationMockService,
        private authMockService: AuthMockService,
        private messageMockService: MessageMockService
    ) {}
    
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        var res : HttpResponse<any> | undefined;
        console.log(req.url);
        if(req.url.startsWith('api/users'))
            res = this.userMockService.handle(req);
        if(req.url.startsWith('api/posts'))
            res = this.postMockService.handle(req);
        if(req.url.startsWith('api/locations'))
            res = this.locationMockService.handle(req);
        if(req.url.startsWith('api/auth'))
            res = this.authMockService.handle(req);
        if(req.url.startsWith('api/messages'))
            res = this.messageMockService.handle(req);
        if(res)
            return of(res).pipe(delay(500))
        
        return next.handle(req);
    }
}
