const express = require('express')

const router = express.Router()

router.get("/" , function(req,res){
    res.send("from productRouter.js")
})

module.exports = router