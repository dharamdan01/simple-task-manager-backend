const fs = require('fs');

const express = require('express');
const app = express();
const PORT = 5000;

const tasksData = fs.readFileSync('./tasks.json','utf-8');
const tasks = JSON.parse(tasksData);

app.use(express.urlencoded({extended: false}));

app.get('/tasks', (req, res) => {
    try
    {
        if(tasks.length > 0)
        {
            return res.status(200).send(tasks)
        }
        else return res.json({message: "No Task added yet"});
    }
    catch(err)
    {
        return res.send({Error: 'Internal Server Error'});
    }
});

app.get("/tasks/:id", (req, res) => {
    try
    {
        const id = req.params.id;
        const user = tasks.find((task) => task.id == id);
        if(user)
        {
            return res.send(user);
        }
        else return res.status(404).json({message: "resource not exist"});
    }
    catch(err)
    {
        return res.status(500).json({Error: 'internal server error'});
    }
});

app.post('/tasks', (req, res) => {
    try
    {
        const body = req.body;
        if(body.title && body.description)
        {
            for(let i = 0; i < tasks.length; i++)
            {
                if(tasks[i].title === body.title && tasks[i].description === body.description)
                {
                    return res.status(409).json({message: "Resource already exists with same data"});
                }
            }
            tasks.push({...body, id: tasks.length + 1, status: "pending"});
            fs.writeFile('./tasks.json', JSON.stringify(tasks, null, 2), (err, data) => {
                return res.status(200).json({status: "pending", id: tasks.length, message: "task added successfully"});
            });
        }
        else return res.status(400).json({message: "400 Bad Request"});
    }
    catch(err)
    {
        return res.status(500).json({Error: "internal server error"});
    }
});

app.put('/tasks/:id', (req, res, next) => {
    const userId = req.params.id;
    const user2 = tasks.find((task) => task.id == userId);
    if(user2)
    {
        const putBody = req.body;
        if(putBody.title && putBody.description)
        {
            tasks[userId - 1].title = putBody.title;
            tasks[userId - 1].description = putBody.description;
            tasks[userId - 1].status = "completed";
            fs.writeFile('./tasks.json', JSON.stringify(tasks, null, 2), (err, data) => {
                return res.status(200).json({message: "Task updated successfully"});
            })
        }
        else return res.status(400).json({message: "400 Bad Request"});
    }
    else
    {
        return res.status(404).json({message: "resource not exists"});
    } 


});

app.delete('/tasks/:id', (req, res) => {
    try
    {
    const delId = req.params.id;
    const user = tasks.find((user) => user.id == delId);
    if(user)
    {    
            tasks.splice(tasks.indexOf(user), 1);
            fs.writeFile('./tasks.json', JSON.stringify(tasks, null, 2), (err, data) => {
                return res.status(200).json({message: "Task deleted successfully"});
            });
    }
    else return res.status(404).json({message: "Resource not exists"});
    }
    catch(err)
    {
        return res.status(500).json({Error: "internal server error"});
    }
});

app.listen(PORT, () => {
    console.log(`server running at PORT: ${PORT}`);
});





