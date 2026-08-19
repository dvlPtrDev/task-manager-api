import { FastifyReply } from "fastify";
import { ErrorCode, SuccessCode } from "../http/http.types";
import { APIResponse, ErrorResult, SuccessResult } from "./response.schema";
import { errorStatusMapper } from "./error.mapper";
import { successStatusMapper } from "./success.mapper";

export function success<T>(data: T): Extract<APIResponse<T>, { success: true }> {
    return {
        success: true,
        data
    }
}
export function failure(code: ErrorCode, message: string): Extract<APIResponse<never>, { success: false }> {
    return {
        success: false,
        error: {
            code,
            message
        }
    }
}
export function unwrap<T>(
    resp: APIResponse<T>, 
    nullDataCode?: ErrorCode,
    nullDataMsg?: string
): SuccessResult<T> | ErrorResult {
    if (!resp.success) return resp;
    if (!resp.data) {
        const code = nullDataCode ?? ErrorCode.INTERNAL_ERROR;
        return failure(code, nullDataMsg ?? "Internal server error");
    }
    return success(resp.data);
}

export function sendReply(reply: FastifyReply) {
    return <T>(data: APIResponse<T>, code?: SuccessCode) => {
        if (!data.success) {    
            return reply.code(errorStatusMapper(data.error.code)).send(data.error)
        }
        const status = successStatusMapper(code ?? SuccessCode.OK)
        if (status === 204) {
            return reply.code(status).send()
        }
        return reply.code(status).send(data.data)
    }
}
