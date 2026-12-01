import AppError from "../errors/AppError.js"

const errorMiddleware = (error, req, res, next) => {
    const statusCode = error instanceof AppError ? error.statusCode : 500
    const message = error instanceof AppError ? error.message : "Internal server error"

    console.error(error)

    return res.json({
        "success": false,
        "message": message,
        "status": statusCode
    })
}

export default errorMiddleware