importScripts("https://www.gstatic.com/firebasejs/12.5.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.5.0/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyAkJ1F_bQShhzfythlCPnrW9hsFThFcsZE",
    authDomain: "vansalrepartidoes2.firebaseapp.com",
    projectId: "vansalrepartidoes2",
    storageBucket: "vansalrepartidoes2.firebasestorage.app",
    messagingSenderId: "1005509694821",
    appId: "1:1005509694821:web:194ad16b8561a40bf13d8c"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("📩 Notificación recibida:", payload);

  const notificationTitle = payload.notification.title || "Nuevo pedido";
  const notificationOptions = {
    body: payload.notification.body || "Tienes un nuevo pedido listo",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
