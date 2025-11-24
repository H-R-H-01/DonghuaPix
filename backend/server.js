const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(express.json()); // check the post method - `//` line
const port = 8000;

const members = require('./users.json');
const { stringify } = require('querystring');

app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET", "PUT", "POST", "PATCH", "DELETE"]
}))

app.get('/btth', (req, res)=>{
    res.send(members);
})

app.get('/btth/:id', (req, res)=>{
    res.send(members[req.params.id]);
})

app.delete('/btth/:index', (req, res)=>{
    let index = Number(req.params.index);

    let updatedMembers = members.filter((_, i)=> i !== index)
    //let updatedMembers = members.filter((_, i)=> i !== index) >>> filter(( _==>(value of index) , i==>(current index) )=> i !== index)

    //fs.writeFile('./users.json', stringify(updatedMembers, null, 2), (err, res)=>{  updatedMembers==>Obj/Value to write, null==>Replace(Filter to update string/ send filtered values), 2==>spacing of the json file
    fs.writeFile('./users.json', JSON.stringify(updatedMembers, null, 2), (err)=>{
        if(err){
            console.log("Error in Deleting Member: ",err);
            res.status(500).send("Error in Delete Method");
        }
        return res.json(updatedMembers);
    });
})

app.post('/btth', (req, res)=> {
    //return  res.json({data: req.body});
    let {name, clan, currentlevel, status} = req.body;

    if(!name || !clan || !currentlevel || !status){
        return res.status(400).send({message: "All fields are required to perform the action"});
    }

    members.push({name, clan, currentlevel, status});

    fs.writeFile('./users.json', JSON.stringify(members, null, 2), (err)=>{
        if(err){
            console.log("Error in Adding New Member: ",err);
            res.status(500).send("Error in Delete Method");
        }
        return res.json({message: "New Member added successfully"});
    });
})

app.patch('/btth/:index', (req, res)=> {
    let index = Number(req.params.index)
    let {name, clan, currentlevel, status} = req.body;

    if(!name || !clan || !currentlevel || !status){
        return res.status(400).send({message: "All fields are required to perform the action"});
    }

    members[index] =  {...req.body};

    fs.writeFile('./users.json', JSON.stringify(members, null, 2), (err)=>{
        if(err){
            console.log("Error in Updating New Member: ",err);
            res.status(500).send("Error in Update Method");
        }
        return res.json({message: "Member Info Updated successfully"});
    });
})


app.listen(port, (err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Server is running on port " + port);
})