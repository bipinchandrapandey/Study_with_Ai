import logger from '../utils/logger.js';
import { ZodError } from 'zod';

const errorHandler = (err, req, res, next) => {
    logger.error(err.stack);

    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            message: 'Validation Error',
            errors: err.errors,
        });
    }

    // Handle other specific errors (e.g. JWT errors, DB errors) here if needed

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
};

export default errorHandler;
