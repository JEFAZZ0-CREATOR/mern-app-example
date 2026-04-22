import { validationResult } from 'express-validator';
import AppError from '../utils/appError.js'; //un punto para la misma carpeta y 2 para diferente carpeta del mismo nivel
import { HTTP_STATUS } from '../utils/httpCodes.js';

const validate = (req, _res, next) => {
    const error = validationResult(req);
    if (errors.isEmpty()) {
        return next();
    };
    const details = errors.array().map((err) => `${err.path}:${err.msg}`).join(', ');
    return next(new AppError(`Validation error - ${details}`, HTTP_STATUS.UNPROCESSABLE_ENTITY));
};

export default validate;