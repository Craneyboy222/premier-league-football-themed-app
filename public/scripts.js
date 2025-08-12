/* JavaScript */
console.log('Application started');

function fetchData(endpoint) {
  fetch(endpoint)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok ' + response.statusText);
      }
      return response.json();
    })
    .then(data => {
      console.log(data);
      // Further processing of data
    })
    .catch(error => {
      console.error('There has been a problem with your fetch operation:', error);
    });
}

document.addEventListener('DOMContentLoaded', function() {
  fetchData('/api/v1/matches');
});

function showNotification(message) {
  if (Notification.permission === 'granted') {
    new Notification(message);
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        new Notification(message);
      }
    });
  }
}

// Real-time updates with WebSockets
const socket = new WebSocket('wss://example.com/socket');
socket.addEventListener('message', function(event) {
  console.log('Message from server:', event.data);
});