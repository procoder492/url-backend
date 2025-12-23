import { body } from "express-validator";

export const urlValidation = [
    body("orginalUrl")
        .trim()
        .notEmpty()
        .isURL({
            protocols: ['http', 'https'],
            require_protocol: true,
        })
        .withMessage('URL Required!')
]