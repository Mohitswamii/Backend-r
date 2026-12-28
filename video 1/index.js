require('dotenv').config()
const express = require('express')


const app = express()
const port = 3000

app.get('/' ,(req,res) => {
    res.send('Hello World !')
})


app.get('/twitter' , (req, res) => {
    res.send("MohitTwitter.com")
})

app.get('/login' , (req,res) => {
    res.send('<h1>Please Login at Chai </h1>')
})


app.get('/youtube' , (req,res) => {
    res.send("<h2> Chai  pe Le Bhai</h2> ");
})



// app.listen( port, () => {
//     console.log(`example app listening on port ${port}`)
// })

app.listen( process.env.PORT, () => {
    console.log(`example app listening on port ${port}`)
})

