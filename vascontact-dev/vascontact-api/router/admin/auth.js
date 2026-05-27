const express = require('express')
const { login, register, forgotPassword,resetPassword } = require('../../controller/auth')
const router = express.Router()

router.post('/login', login)
router.post('/register', register)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password/:tokenId', resetPassword)

module.exports = router

