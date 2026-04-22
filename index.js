const express = require("express")
const port  = 8000;
const app = express();

app.use(express.json())
const users = [
{
name : "aysar",
id : 1234
},
{
  name : "yamin",
  id : 12345
}
]


app.get("/users",(req,res)=>{
res.json(users)
console.log(users)
})


app.get("/users/filter" , (req , res)=>{
const {name} = req.query;

const user  = users.filter((user , index)=>{
    return user.name == name
})

res.json(user)

})



app.get("/users/:id", (req,res)=>{
const {id} = req.params
const user = users.filter((user , index)=>{
  return user.id == id
})
res.json(user)
})

app.post("/users/create",(req,res)=>{
  const {name , id} = req.body;

  users.push({
    name , id
  })

  res.json(users)
})







app.listen(port , ()=>{
  console.log(`running on port ${port}`)
})