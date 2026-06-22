const express = require("express");
const bodyParser = require("body-parser");
const db = require("./db");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/api/todo_in", (req, resp) => {
  let { title, description } = req.body;

  let sqlQuery =
    "Insert into todo (title,description, start_date, status) values (?,?,current_timestamp(),0)";
  db.query(sqlQuery, [title, description], (err, result) => {
    if (err) {
      console.log(err);
    } else {
      resp.json("Data Inserted");
    }
  });
});

app.get("/api/todolist", (req, resp) => {
  const sql =
    "select id,title,description,DATE_FORMAT(start_date,'%Y-%m-%d')as start_date,  DATE_FORMAT (end_date, '%Y-%m-%d') as end_date ,status from todo";
  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
    } else {
      console.log("display list");
      resp.json(result);
    }
  });
});

app.delete('/api/todo_remove/:id', (req,resp) =>{
  const {id} = req.params
  let userid = Number(id)
  // console.log(userid);

  let sql = "delete from todo where id =?"
  db.query(sql,[id], (err)=>{
      if(err){console.log(err)
      }
  else {resp.json({ message: "Record Deleted" })}
  })
})


// -------------------------------- Update

app.put('/api/todo_update/:id', (req,resp)=>{
  const {id} = req.params
  const {title,description} = req.body
console.log(req.body);

  const sql = "Update todo set title=?, description = ? where id=?"
  db.query(sql,[title,description,id], (err,result)=>{
      if(err) console.log(err)
          else{resp.json("updated")}
      
  }) 
})

// ------------------------ Complete

app.put('/api/todo_complete/:id',(req,resp)=>{
  const {id} = req.params
  // const userid = Number(id)
  const sql  = "update todo set end_date=current_timestamp(), status=1 where id=?"
  db.query(sql,[id],(err,result) =>{
      if(err)console.log(err);
      
      else{resp.json(result)}
  })

})


app.listen(3010, () => {
  console.log("Server is running on port 3010");
});
