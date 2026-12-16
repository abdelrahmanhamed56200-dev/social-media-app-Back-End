export function globalErrorHandler(err, req, res, _next) {
    console.error("Global Error:", err);
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            message: err.message,
            success: false,
            stack: err.stack,
        });
    }
    return res.status(500).json({
        error: "Something went wrong",
        success: false,
    });
}
//# sourceMappingURL=error.handler.js.map