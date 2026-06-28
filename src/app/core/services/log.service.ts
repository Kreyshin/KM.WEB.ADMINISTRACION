import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export type LogLevel = 'info' | 'warn' | 'error';

@Injectable({ providedIn: 'root' })
export class LogService {
  private http = inject(HttpClient);

  send(level: LogLevel, message: string, extra?: object) {
    const payload = {
      streams: [
        {
          stream: {
            app: 'karma-frontend',
            level,
            env: environment.name,
          },
          values: [
            [
              `${Date.now() * 1000000}`,
              JSON.stringify({
                message,
                timestamp: new Date().toISOString(),
                ...extra,
              }),
            ],
          ],
        },
      ],
    };

    // fire and forget, no interrumpe el flujo
    this.http
      .post(environment.lokiUrl, payload, {
        headers: { 'Content-Type': 'application/json' },
      })
      .subscribe({
        error: (e) => console.warn('Log no enviado a Loki:', e),
      });
  }
}
