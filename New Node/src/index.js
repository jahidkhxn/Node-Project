import express from 'express'
import bodyParser from 'body-parser'
import {db} from './db/db_con.js'
import path from 'path'

const app = express()

const port = 2004

const __dirname = import.meta.dirname

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname,'./veiws'))

app.use(bodyParser.urlencoded({ extended: true}))

// CREATE FORM
app.get('/add', (req,res) => {
    res.sendFile(path.join(__dirname, 'views', 'register.html'))
})

// create insert
app.post('/add', (req,res) => {
    const { name, email, password } = req.body
    db.query(
        "INSERT INTO students SET ?",
        { name:name, email:email, password:password},
        () => res.redirect('/login')
    )
})

app.use('/main',express.static('/public'))
app.use('/assets',express.static('./src/assets'))

app.get('/', (req, res) => {
    console.log('http://localhost:2004/')
    res.send('<h1 align="center" style="color:red;">Hello, World</h1>')
})

app.use('/first', (req,res) => {
    res.sendFile(__dirname + '/first.html')
})

app.use('/login', (req,res) => {
    res.sendFile(__dirname + '/views/login.html')
})

app.use('/register', (req,res) => {
    res.sendFile(__dirname + '/views/register.html')
})

app.get('/home', (req, res) => {
    res.sendFile(__dirname + '/demo.html')
})

app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/about.html')
})

app.listen(port, (req, res) => {
    console.log(`Server is running on http://localhost:${port}`)
})