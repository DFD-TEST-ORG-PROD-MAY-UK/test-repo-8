const express = require('express');
const { exec } = require('child_process');
const fs = require('fs');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello from Node.js App!');
});

app.get('/file', (req, res) => {
    // Path traversal vulnerability for testing
    const filename = req.query.name;
    const content = fs.readFileSync(`./data/${filename}`);
    res.send(content);
});

app.post('/exec', (req, res) => {
    // Command injection vulnerability for testing
    const cmd = req.body.command;
    exec(cmd, (error, stdout) => {
        res.send(stdout);
    });
});

app.get('/redirect', (req, res) => {
    // Open redirect vulnerability for testing
    const url = req.query.url;
    res.redirect(url);
});

app.listen(3000, () => console.log('Server running on port 3000'));
