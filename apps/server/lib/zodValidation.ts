import { ExceptionFilter, Catch, ArgumentsHost, BadRequestException } from '@nestjs/common';
import { ZodValidationException } from 'nestjs-zod';
import type { FastifyReply } from 'fastify';
import { ZodError } from 'zod';

@Catch(ZodValidationException)
export class ValidationExceptionFilter implements ExceptionFilter {
    catch(exception: BadRequestException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<FastifyReply>();
        const request = ctx.getRequest();

        // Check if it's a validation error (from ZodValidationPipe)
        const status = 422; // Unprocessable Entity
        const exceptionResponse = exception.getResponse() as { errors: ZodError[] };

        response.status(status);
        return response.send({
            statusCode: status,
            message: 'Validation failed',
            errors: typeof exceptionResponse === 'object'
                ? [...exceptionResponse.errors]
                : { message: exceptionResponse },
            timestamp: new Date().toISOString(),
            path: request.url,
        });
    }
}