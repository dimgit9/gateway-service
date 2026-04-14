import type { OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom, type Observable } from 'rxjs';

/**
 * Extracts only the keys of T whose values are gRPC methods:
 * (payload) => Observable<...>
 *
 * Step 1: map each key K → either K or never
 * Step 2: [keyof T] → turn the object into a union of values
 *
 * Result: union of method names that are callable gRPC methods
 */
type MethodKeys<T> = {
  [K in keyof T]: T[K] extends (payload: any) => Observable<any> ? K : never;
}[keyof T];

/**
 * Extracts the REQUEST type from a gRPC method
 *
 * If F is:
 *   (payload: LoginRequest) => Observable<...>
 *
 * Then:
 *   Req = LoginRequest
 */
type MethodRequest<F> = F extends (payload: infer Req) => Observable<any>
  ? Req
  : never;

/**
 * Extracts the RESPONSE type from a gRPC method
 *
 * If F is:
 *   (payload: ...) => Observable<LoginResponse>
 *
 * Then:
 *   Res = LoginResponse
 */
type MethodResponse<F> = F extends (payload: any) => Observable<infer Res>
  ? Res
  : never;

export class AbstractGrpcClient<T extends object> implements OnModuleInit {
  /**
   * Will hold the actual gRPC service instance (e.g. AuthService)
   * Assigned after module initialization
   */
  protected service!: T;

  /**
   * @param client - low-level Nest gRPC client
   * @param serviceName - name of the service inside proto (e.g. "AuthService")
   */
  protected constructor(
    private readonly client: ClientGrpc,
    private readonly serviceName: string,
  ) {}

  /**
   * Lifecycle hook — runs after DI is ready
   *
   * Here we retrieve the strongly-typed service proxy from Nest
   */
  onModuleInit(): void {
    this.service = this.client.getService<T>(this.serviceName);
  }

  /**
   * Generic method to call any gRPC method safely
   *
   * @param method - only keys that are valid gRPC methods (filtered by MethodKeys)
   * @param payload - automatically inferred request type for that method
   *
   * @returns Promise of the inferred response type
   */
  async call<K extends MethodKeys<T>>(
    method: K,
    payload: MethodRequest<T[K]>,
  ): Promise<MethodResponse<T[K]>> {
    /**
     * We assert the method type here because TS cannot fully guarantee
     * that T[K] is callable (even though we filtered it via MethodKeys)
     */
    const fn = this.service[method] as (
      payload: MethodRequest<T[K]>,
    ) => Observable<MethodResponse<T[K]>>;

    /**
     * Call the gRPC method → returns Observable<Response>
     */
    const observable = fn(payload);

    /**
     * Convert Observable → Promise using lastValueFrom
     *
     * gRPC in Nest returns Observables, but most app code prefers Promises
     */
    return await lastValueFrom(observable);
  }
}
