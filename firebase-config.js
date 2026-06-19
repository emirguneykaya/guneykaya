/* ============================================================
   FIREBASE YAPILANDIRMASI
   ------------------------------------------------------------
   Sevk programı ve kullanıcıların TÜM CİHAZLARDA ORTAK çalışması
   için bu dosyayı kendi Firebase projenizin bilgileriyle doldurun.

   Adımlar README.md dosyasında anlatılıyor. Özet:
   1) https://console.firebase.google.com adresinden bir proje açın.
   2) Build > Firestore Database > "Create database" ile veritabanını açın.
   3) Build > Authentication > "Anonymous" oturumunu etkinleştirin.
   4) Proje ayarları (dişli) > "Your apps" > Web (</>) uygulaması ekleyin.
   5) Size verilen firebaseConfig değerlerini aşağıya yapıştırın.

   Bu değerleri doldurmadan da site çalışır; ancak veriler yalnızca
   AÇILDIĞI CİHAZDA saklanır (ortak olmaz). Boş bıraktığınızda site
   otomatik olarak "yerel mod"a düşer.
   ============================================================ */

window.FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
