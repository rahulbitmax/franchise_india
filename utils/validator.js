import { body, validationResult } from 'express-validator';

const validateFranchisorDetails = [
    body('categories').notEmpty().withMessage('Categories are required.'),
    body('sector').notEmpty().withMessage('Sector is required.'),
    body('serviceProduct').notEmpty().withMessage('Service/Product is required.'),
    body('state').notEmpty().withMessage('State is required.'),
    body('city').notEmpty().withMessage('City is required.'),
    body('minInvestment').isNumeric().withMessage('Minimum investment must be a number.'),
    body('maxInvestment').isNumeric().withMessage('Maximum investment must be a number.'),
    body('areaRequired').matches(/^\d+\s*-\s*\d+$/).withMessage('Area Required must be in the format "Min - Max".'),
    body('franchiseOutlets').matches(/^\d+\s*-\s*\d+$/).withMessage('Franchise Outlets must be in the format "Min - Max".'),
    body('franchisorName').notEmpty().withMessage('Franchisor name is required.'),
    body('aboutSection').notEmpty().withMessage('About section is required.'),
    body('logoUrl').notEmpty().withMessage('Franchisor logo URL is required.'),
];

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

export {validateFranchisorDetails,validateRequest};