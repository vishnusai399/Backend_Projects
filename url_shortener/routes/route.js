const express=require('express')
const { handleGenerateNewUrl, handleGetUrl, handleGetAnalytics } = require('../controllers/url')

const router=express.Router()


router.post('/',handleGenerateNewUrl)
router.get('/:shortId',handleGetUrl)
router.get('/:shortId/analytics',handleGetAnalytics)
module.exports=router