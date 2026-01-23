const express = require('express');
const path = require('path');
const socket = require('socket.io');

const app = express();

const messages = [];
const users = [];


app.use(express.static(path.join(__dirname, 'client')));

app.get(/(.*)/, (req, res) => {
  res.sendFile(path.join(__dirname, '/client/index.html'));
});

const server = app.listen(8000, () => {
  console.log('Server is running on Port:', 8000)
});
const io = socket(server);

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (userName) => {
    users.push({name: userName, id: socket.id});
    console.log('New user:', userName);
    socket.broadcast.emit('newUser', userName);
  });

  socket.on('message', (message) => {
    console.log('Oh, I\'ve got something from ', socket.id);
    messages.push(message);
    socket.broadcast.emit('message', message);
  });

  socket.on('disconnect', () => {
    const user = users.find(u => u.id === socket.id);
    if (!user) return;

    const index = users.findIndex(u => u.id === socket.id);
    users.splice(index, 1);

    console.log(user.name + ' disconnected');

    socket.broadcast.emit('removeUser', user.name);
  });
});
