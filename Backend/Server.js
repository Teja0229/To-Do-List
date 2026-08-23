const express = require('express');
const cors = require('cors');
const app = express();
const mysql = require('mysql2');
require('dotenv').config();
require('dotenv').config();


app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    port: process.env.DB_PORT
});

db.connect((err) => {
    if(err) {
        console.log('Error connecting to database');
        return;
    }
    console.log('Connected to database');
    
})

app.get('/', (req, res) => {
    
    db.query('select * from todoItems', (err, result) => {  
        if(err) {
            console.log('Error Occured', err);
            return
        }
        console.log("Data: ", result);
        res.send(result);
    })
})

app.post('/add-item', (req, res) => {
    console.log(req.body);
    
    db.query(`insert into todoItems(itemDescription) values('${req.body.text}')`,(err, result) => {
        if(err) {
            console.log('Error Occured', err);
            return;
        }
        console.log('Created successfull');
    })

    res.send("added successfully");

}); 

app.put('/edit-item', (req, res) => {
    console.log('Line 54:', req.body);

    const { ID, itemDescription } = req.body;

    db.query(
        'UPDATE todoItems SET itemDescription = ? WHERE ID = ?',
        [itemDescription, ID],
        (err, result) => {

            if (err) {
                console.log('Error Occured:', err);
                return res.status(500).send("Update failed");
            }

            console.log('Updated successfully');

            res.send("Update successful");
        }
    );
});


app.delete('/delete-item/:ID', (req, res) => {

console.log('Delete ID:', req.params.ID);

    db.query(
        'DELETE FROM todoItems WHERE ID = ?',
        [req.params.ID],
        (err, result) => {

            if (err) {
                console.log('Error Occured:', err);
                return res.status(500).send("Delete failed");
            }

            console.log('Deleted successfully');

            res.send("Delete successful");
        }
    );
});


app.listen(3000, ()  => {
    console.log('Server is running on port 3000');
})


