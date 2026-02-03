import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (
  request: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1laWQiOiI1OTIxMjVkMi0yNDY1LTQxZWEtODE2Ni00NWEwNWY5ZjgxZjMiLCJ1bmlxdWVfbmFtZSI6Ik1hcmNvcyIsImVtYWlsIjoiTWFyY29zIiwibmJmIjoxNzcwMDc2MjIwLCJleHAiOjE3NzAwODM0MjAsImlhdCI6MTc3MDA3NjIyMH0.pS91gJMugXj3YKuTlrzgJTHWAZPB1orpITPdFSTZhQ0";

  const authReq = request.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authReq)
};
