const express = require('express')

const router = express.Router()

router.get("/" , function(req,res){
    res.send("from usersRouter.js")
})

module.exports = router