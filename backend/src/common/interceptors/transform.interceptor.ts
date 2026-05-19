import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  status_code: number;
  message: string;
  data: T;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T>> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    const response = context.switchToHttp().getResponse();
    return next.handle().pipe(
      map((data) => {
        let message = 'Success';
        let resultData = data;

        if (data && typeof data === 'object' && 'message' in data) {
          message = data.message;
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { message: _, ...rest } = data;
          resultData = Object.keys(rest).length > 0 ? rest : null;
        }

        return {
          status_code: response.statusCode,
          message: message,
          data: this.serialize(resultData),
        };
      }),
    );
  }

  private serialize(obj: any): any {
    if (obj === null || obj === undefined) return obj;
    if (typeof obj === 'bigint') return obj.toString();
    if (obj instanceof Date) return obj; // Tambahkan ini agar tanggal tidak rusak
    if (Array.isArray(obj)) return obj.map((item) => this.serialize(item));
    if (typeof obj === 'object') {
      return Object.fromEntries(
        Object.entries(obj).map(([key, value]) => [key, this.serialize(value)]),
      );
    }
    return obj;
  }
}
