import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { finalize, type Observable } from 'rxjs';
import { InjectMetric } from '@willsoto/nestjs-prometheus';
import { Counter, Gauge, Histogram } from 'prom-client';
import type { Request, Response } from 'express';

@Injectable()
export class HttpMetricsInterceptor implements NestInterceptor {
  private SERVICE_NAME: string;

  constructor(
    @InjectMetric('http_requests_total')
    private readonly total: Counter<string>,
    @InjectMetric('http_request_duration_seconds')
    private readonly duration: Histogram<string>,
    @InjectMetric('http_requests_in_flight')
    private readonly inFlight: Gauge<string>,
  ) {
    this.SERVICE_NAME = 'gateway';
  }

  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    const req = context.switchToHttp().getRequest<Request>();
    const res = context.switchToHttp().getResponse<Response>();

    const method = req.method;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const route: string = req.route.path || 'unknown';

    this.inFlight.inc({ service: this.SERVICE_NAME });

    const endTimer = this.duration.startTimer();

    return next.handle().pipe(
      finalize(() => {
        const status = res.statusCode.toString();

        this.total.inc({
          service: this.SERVICE_NAME,
          method,
          route,
          status,
        });

        endTimer({
          service: this.SERVICE_NAME,
          method,
          route,
          status,
        });

        this.inFlight.dec({
          service: this.SERVICE_NAME,
        });
      }),
    );
  }
}
