const express = require('express');
const {
    getRulesByHub,
    createRule,
    updateRule,
    deleteRule
} = require('../controllers/ruleController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
    .post(createRule);

router.route('/:id')
    .put(updateRule)
    .delete(deleteRule);

router.route('/hub/:hubId')
    .get(getRulesByHub);

module.exports = router;
