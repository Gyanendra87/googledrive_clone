const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');



router.get('/register', (req, res) => {
    res.render('register'); // Renders the register.ejs view
});
router.post('/register',
    body ('email').trim().isEmail(),
    body('password').trim().isLength({min:6}),
    body('username').trim().not().isEmpty(),
    (req, res, next) => {
        const errors = validationResult(req);
        console.log(errors);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array(), message: "Validation failed" });
        }
        // Handle user registration logic here
        console.log(req.body);
        res.send('User registered successfully!');
    });
module.exports = router;
