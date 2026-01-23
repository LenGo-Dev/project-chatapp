const socket = io();
socket.on('newUser', (name) => {
  addMessage('Chat Bot', `${name} has joined the conversation!`, true);
});
socket.on('removeUser', (name) => {
  addMessage('Chat Bot', `${name} has left the conversation... :(`, true);
});
socket.on('message', ({ author, content }) => {
  addMessage(author, content);
})

socket.emit('message', {
  author: 'John',
  content: 'Hello world'
});

const loginForm = document.getElementById('welcome-form');
const messagesSection = document.getElementById('messages-section');
const messagesList = document.getElementById('messages-list');
const addMessageForm = document.getElementById('add-messages-form');
const userNameInput = document.getElementById('username');
const messageContentInput = document.getElementById('message-content');

let userName = '';

loginForm.addEventListener('submit', login);

function login(event) {
  event.preventDefault();

  if (userNameInput.value.trim() === '') {
    alert('Enter User Name!');
    return;
  }

  userName = userNameInput.value.trim();
  socket.emit('join', userName);
  loginForm.classList.remove('show');
  messagesSection.classList.add('show');
}

addMessageForm.addEventListener('submit', sendMessage);
function sendMessage(event) {
  event.preventDefault();

  let messageContent = messageContentInput.value;

  if(!messageContent.length) {
    alert('You have to type something!');
  }
  else {
    addMessage(userName, messageContent);
    socket.emit('message', { author: userName, content: messageContent })
    messageContentInput.value = '';
  }
}

function addMessage(author, content, isSystem = false) {
  const message = document.createElement('li');
  message.classList.add('message', 'message--received');

  if (author === userName) message.classList.add('message--self');
  if (isSystem) message.classList.add('message--system');

  message.innerHTML = `
    <h3 class="message__author">${author === userName ? 'You' : author}</h3>
    <div class="message__content">
      ${isSystem ? `<em>${content}</em>` : content}
    </div>
  `;

  messagesList.appendChild(message);
}