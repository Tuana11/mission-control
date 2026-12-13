const fs = require('fs');
const express = require('express');
const app = express();
const PORT = 3000;

const veri = fs.readFileSync('./tasks.json', 'utf-8');
const tasks = JSON.parse(veri);

app.use(express.json());
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

app.get('/', (req, res) => {
    res.json({ mesaj: 'Mission Control API running.'});
});

function save(){
    const metin = JSON.stringify(tasks, null, 2);
    fs.writeFileSync('./tasks.json', metin);
}

function validateTask(req, res, next){
    if(!req.body.title){
        return res.status(400).json({ error: 'Title cannot be empty'})
    }
    if(!req.body.description){
        return res.status(400).json({ error: 'Description cannot be empty'})
    }
    if(!req.body.assignee){
        return res.status(400).json({ error: 'Assignee cannot be empty'})
    }
    if(!['high', 'medium', 'low'].includes(req.body.priority)){
        return res.status(400).json({ error: 'Priority must be high,medium or low'})
    }
    if(!['pending', 'in-progress', 'completed'].includes(req.body.status)){
        return res.status(400).json({ error: 'Status must be pending, in-progress or completed'})
    }
    next();
}

app.get('/tasks', (req, res) => {
    const status = req.query.status;
    let result = tasks;
    if(status){
        result = tasks.filter(t => t.status === status);
    }
    const priority = req.query.priority;
    if(priority){
        result = result.filter(t => t.priority === priority);
    }
    const page = Number(req.query.page);
    const limit = Number(req.query.limit);
    if(page && limit){
        const starting = (page - 1) * limit;
        const ending = starting + limit;
        result = result.slice(starting, ending);
    }
    res.json(result);
});

app.get('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(f => f.id === id);
    if (!task){
        return res.status(404).json({ error: 'Task not found'});
    }
    res.json(task);
});

app.post('/tasks', validateTask, (req, res) => {
    const ids = tasks.map(i => i.id);
    const newId = Math.max(...ids) + 1;
    const newTask = {
        id: newId,
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority,
        assignee: req.body.assignee,
        status: req.body.status,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    save();
    res.status(201).json(newTask);
});

app.delete('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const order = tasks.findIndex(i => i.id === id);
    if(order === -1){
        return res.status(404).json({ error: 'Task not found'});
    }
    tasks.splice(order, 1);
    save();
    res.json({ message: 'Task deleted'});
});

app.put('/tasks/:id', validateTask, (req, res) => {
    const id = Number(req.params.id);
    const order = tasks.findIndex(i => i.id === id);
    if(order === -1){
        return res.status(404).json({ error: 'Task cannot find'});
    }
    const updatedTask = {
        id: id,
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority,
        assignee: req.body.assignee,
        status: req.body.status,
        createdAt: tasks[order].createdAt
    }
    tasks[order] = updatedTask;
    save();
    res.status(200).json(updatedTask);
});

app.listen(PORT, () => {
    console.log('Server running');
});