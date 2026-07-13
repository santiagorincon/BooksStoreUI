import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

const TOKEN_KEY = 'bookapi_token';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

    const router = inject(Router);

    const token = localStorage.getItem(TOKEN_KEY);

    const request = token
        ? req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        })
        : req;

    return next(request).pipe(

        catchError((error: HttpErrorResponse) => {

            if (error.status === 401) {

                localStorage.removeItem(TOKEN_KEY);
                localStorage.removeItem('bookapi_username');

                router.navigate(['/login']);
            }

            return throwError(() => error);

        })

    );

};