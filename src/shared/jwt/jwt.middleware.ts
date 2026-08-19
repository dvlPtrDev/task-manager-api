import { FastifyReply, FastifyRequest, HookHandlerDoneFunction } from "fastify";
import { sendReply } from "../response/response.helper";
import { ErrorCode } from "../http/http.types";
import { jwtService } from "../../factory";

export async function validateJwt(
    req: FastifyRequest,
    rep: FastifyReply
) {
    const authorization = req.headers.authorization;
    if (!authorization) {
        sendReply(rep)({
            success: false,
            error: {
                code: ErrorCode.UNAUTHORIZED,
                message: "Invalid or expired token"
            }
        });
        return;
    }
    const token = authorization.slice(7);
    const validateTokenResult = await jwtService.verifyToken(token);
    if (!validateTokenResult.success) {
        sendReply(rep)(validateTokenResult);
        return;
    }
    const userId = Number(validateTokenResult.data.payload.sub);

    if (
        !Number.isSafeInteger(userId) || userId <= 0
    ) {
        sendReply(rep)({
            success: false,
            error: {
                code: ErrorCode.UNAUTHORIZED,
                message: "Invalid or expired token"
            }
        });
        return;
    }
    req.auth = {
        userId
    }
}