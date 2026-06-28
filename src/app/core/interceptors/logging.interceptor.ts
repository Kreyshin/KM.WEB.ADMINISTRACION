import { inject } from "@angular/core";
import { LogService } from "../services/log.service";
import { tap } from "rxjs";
import { HttpInterceptorFn, HttpResponse } from "@angular/common/http";

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const logger = inject(LogService);
  const startTime = Date.now();
  const duration = () => `${Date.now() - startTime}ms`;

  // ← excluir peticiones a Loki para evitar el loop
  if (req.url.includes('loki') || req.url.includes('3101')) {
    return next(req);
  }

  return next(req).pipe(
    tap({
      next: (event) => {
        if (event instanceof HttpResponse) {
          logger.send('info', `${req.method} ${req.url}`, {
            status: event.status,
            duration: duration(),
          });
        }
      },
      error: (error) => {
        logger.send('error', `${req.method} ${req.url} FAILED`, {
          status: error.status,
          message: error.message,
          duration: duration(),
          url: req.url, // ← URL de la API que falló
          method: req.method,
        });
      },
    }),
  );
};
