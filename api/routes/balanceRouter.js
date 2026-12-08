const express = require("express")
const { getBalances, getBalanceByID, getTotalBalance , getAllDebit, getAllCredit, getLastDebit} = require("../controllers/balanceController")
const { verifyAdmin } = require("../utils/verifyToken")

const router = express.Router()

router.get('/total', verifyAdmin, getTotalBalance)
router.get('/', verifyAdmin, getBalances)
router.get('/:id', verifyAdmin, getBalanceByID)
router.get('/debit', verifyAdmin, getAllDebit)
router.get('/credit', verifyAdmin, getAllCredit)
router.get('/last-debit', verifyAdmin, getLastDebit)
// router.get('/')


module.exports = router