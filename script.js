/* 1. Escalar el póster */
(function () {
    const poster = document.querySelector('.poster');

    function adjustPoster() {
        const scale = Math.min(1, window.innerWidth / 470);

        poster.style.transform = `scale(${scale})`;
        poster.style.transformOrigin = 'top left';

        poster.style.marginBottom =
            `${poster.offsetHeight * (scale - 1)}px`;

        poster.style.marginLeft = '0';
    }

    window.addEventListener('resize', adjustPoster);
    adjustPoster();
})();


/* 2. Ventana de mensajes (Firebase) */
(function () {
    'use strict';

    const modal = document.getElementById("messageModal");
    const openButton = document.getElementById("openMessageModal");
    const closeButton = document.getElementById("closeMessageModal");
    const form = document.getElementById("messageForm");
    const textarea = document.getElementById("visitorMessage");
    const status = document.getElementById("messageStatus");
    const sendButton = document.getElementById("sendMessage");

    let db;
    let firebaseReady;

    async function initializeFirebase() {
        if (!firebaseReady) {
            firebaseReady = (async () => {
                const [{ initializeApp }, {
                    getFirestore,
                    collection,
                    addDoc,
                    serverTimestamp
                }] = await Promise.all([
                    import("https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js"),
                    import("https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js")
                ]);

                const firebaseConfig = {
                    apiKey: "AIzaSyD1nXxNM5PPZS7GevoJUXTY73uo4VXJWng",
                    authDomain: "woodland-3792b.firebaseapp.com",
                    projectId: "woodland-3792b",
                    storageBucket: "woodland-3792b.firebasestorage.app",
                    messagingSenderId: "576799497865",
                    appId: "1:576799497865:web:6c1382e81c1a2604a13058",
                    measurementId: "G-3KCXLZ27S4"
                };

                const app = initializeApp(firebaseConfig);
                db = getFirestore(app);

                return { collection, addDoc, serverTimestamp };
            })();
        }

        return firebaseReady;
    }

    openButton.addEventListener("click", () => {
        modal.showModal();
    });

    closeButton.addEventListener("click", () => {
        modal.close();
    });

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const mensaje = textarea.value.trim();

        if (!mensaje || mensaje.length > 1000) {
            status.textContent = "Write a valid message.";
            return;
        }

        sendButton.disabled = true;
        status.textContent = "...";

        try {
            const { collection, addDoc, serverTimestamp } =
                await initializeFirebase();

            await addDoc(collection(db, "mensajes"), {
                mensaje,
                fecha: serverTimestamp()
            });

            status.textContent = "sent.";
            textarea.value = "";

            setTimeout(() => {
                modal.close();
                status.textContent = "";
            }, 1200);

        } catch (error) {
            console.error("Error:", error);
            status.textContent = "Could not send the message.";
        } finally {
            sendButton.disabled = false;
        }
    });
})();


/* 3. Música */
(function () {
    const music = document.getElementById('bgMusic');
    const button = document.getElementById('playButton');
    const windowBox = document.getElementById('trackWindow');
    const closeButton = document.getElementById('closeTrack');
    const events = ['click', 'touchend', 'keydown'];

    music.volume = 0.6;

    function removeListeners() {
        events.forEach(e => document.removeEventListener(e, startMusic, true));
    }

    function startMusic() {
        music.play().then(removeListeners).catch(() => {});
    }

    button.addEventListener('click', () => {
        windowBox.hidden = false;
        startMusic();
    });

    closeButton.addEventListener('click', () => {
        windowBox.hidden = true;
    });

    events.forEach(e => document.addEventListener(e, startMusic, true));
    startMusic();
})();
