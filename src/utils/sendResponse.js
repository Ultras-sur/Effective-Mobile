const sendErrorResponse = (res, code, errorMessage, details) => res.status(code).send({
    status: 'error',
    error: errorMessage,
    details: details ?? null,
});

const sendSuccessResponse = (res, code, data, message = 'Successful') => res.status(code).send({
    status: 'success',
    data,
    message,
});

export { sendErrorResponse, sendSuccessResponse };