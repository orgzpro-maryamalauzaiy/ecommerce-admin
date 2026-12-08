const express = require('express')
const { verifyAdmin } = require('../../api/utils/verifyToken')
const { getBalance } = require('../../api/controllers/balanceController')
const router = express.Router()

router.get('/balance', verifyAdmin, getBalance)
router.get('/total-transaction', verifyAdmin, getTotalTransaction)

module.exports = router
