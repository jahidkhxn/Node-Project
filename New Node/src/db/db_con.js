import mysql from 'mysql2'

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'nipstec',
    database: 'data'
})

connection.connect((err) => {
    if(err) throw err;
    console.log("MySQl Connected")
})
const db = connection
export{ db }