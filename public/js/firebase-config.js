// Reemplaza estos valores por los de Firebase Console -> Configuración del proyecto -> Tu app web.
const firebaseConfig = {
  apiKey: "AIzaSyCefy7uR1G-MMH91CpmJ0bCnZU15UnXlYo",
  authDomain: "aulafix-uleam-cba1d.firebaseapp.com",
  projectId: "aulafix-uleam-cba1d",
  storageBucket: "aulafix-uleam-cba1d.firebasestorage.app",
  messagingSenderId: "651735583854",
  appId: "1:651735583854:web:b1957a41610d7f9829aa7f",
  measurementId: "G-P10YELPM66"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

console.log (
  "Firebase conectado correctamente",
  firebaseConfig.projectId
)
