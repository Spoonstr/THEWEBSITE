const express = require('express')
const app = express()
const PORT = 3000

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

const main = require('./routes/main')

app.use('/', main)

app.listen(PORT,() => {
    console.log(`Listening on PORT ${PORT}`)
})
