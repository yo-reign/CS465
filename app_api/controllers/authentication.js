const passport = require('passport');
const User = require('../models/user');

const register = async (req, res) => {
    try {
        if (!req.body.name || !req.body.email || !req.body.password) {
            return res.status(400).json({ message: 'All fields required' });
        }

        const user = new User({
            name: req.body.name,
            email: req.body.email,
            password: '',
        });

        user.setPassword(req.body.password);
        const saved = await user.save();
        if (!saved) {
            return res.status(400).json({ message: 'Failed to register user' });
        }

        const token = user.generateJWT();
        return res.status(201).json({ token });
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

const login = (req, res) => {
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ message: 'All fields required' });
    }

    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res.status(500).json(err);
        }
        if (user) {
            const token = user.generateJWT();
            return res.status(200).json({ token });
        }
        return res.status(401).json(info || { message: 'Unauthorized' });
    })(req, res);
};

module.exports = { register, login };
