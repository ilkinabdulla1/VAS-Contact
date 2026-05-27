const express = require('express')
const { login, register, forgotPassword,resetPassword } = require('../../controller/auth')
const router = express.Router()

router.post('/login', login)
router.post('/register', register)
router.post('/forgot-password', forgotPassword)
router.put('/reset-password/:resetToken', resetPassword)

module.exports = router
