/**
 * Response error code.
 */
enum ResponseErrorCode {
    /**
     * Internal server error.
     *
     * For `errorRequestHandler` function.
     */
    Server = "server",
}

const RESPONSE_ERROR_MESSAGES: Record<ResponseErrorCode, string> = {
    [ResponseErrorCode.Server]: "Internal server error",
};

/**
 * Get response error message by code.
 */
const getResponseErrorMessage = (code: ResponseErrorCode): string => {
    return RESPONSE_ERROR_MESSAGES[code];
};

export { getResponseErrorMessage, ResponseErrorCode };
