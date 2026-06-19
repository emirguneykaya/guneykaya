# Güneykaya · Araç Merkezi

Şirket içi araçların tek bir arayüzde toplandığı, GitHub Pages üzerinde
yayınlanabilen statik bir web uygulaması.

İçindeki araçlar:
- **Toplu PDF Yazdırma** — birden fazla PDF'i tek seferde birleştirip yazdırma.
- **Ürün Teslim Formu** — doldurulabilir, yazdırılabilir teslim formu.
- **Sevk Programı** — günlük sevk ajandası (müşteri adı, telefon, saat, not).
- **Kullanıcı Yönetimi** — giriş yapacak kullanıcıları yalnızca yönetici ekler.

---

## Hızlı başlangıç (yerel deneme)

`index.html` dosyasını bir tarayıcıda açmanız yeterli. Bu durumda veriler
yalnızca **o cihazda** saklanır (ortak çalışmaz). Ortak çalışma için aşağıdaki
Firebase adımlarını uygulayın.

---

## Ortak (bulut) çalışma — Firebase kurulumu

Sevk programının ve kullanıcı hesaplarının **tüm cihazlarda ortak** olması,
yani bir cihazda eklenen sevkiyatın diğerlerinde de görünmesi için ücretsiz
**Firebase Firestore** kullanılır.

1. **Proje oluşturun:** https://console.firebase.google.com → *Add project*.
2. **Firestore'u açın:** Sol menüde **Build → Firestore Database → Create
   database**. Konum seçin, "Production mode" ile başlayın (kuralları 4. adımda
   ayarlayacağız).
3. **Anonim girişi açın:** **Build → Authentication → Get started →
   Sign-in method → Anonymous → Enable.**
4. **Güvenlik kurallarını ayarlayın:** Firestore → **Rules** sekmesine şunu
   yapıştırıp **Publish** edin:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /app/{doc} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

   Bu kural, yalnızca uygulama üzerinden (anonim oturumla) erişime izin verir.
5. **Web uygulaması ekleyin:** Proje ayarları (⚙️) → **Your apps → Web (</>)**.
   Bir takma ad verin; size bir `firebaseConfig` nesnesi gösterilecek.
6. **Değerleri yapıştırın:** Bu projedeki **`firebase-config.js`** dosyasını
   açın ve `PASTE_...` yazan alanları kendi değerlerinizle değiştirin.

Yapılandırma doğruysa, uygulamadaki **Kullanıcı Yönetimi** ekranında
"Veri kaynağı: **Bulut (ortak)**" yazdığını görürsünüz.

---

## GitHub'a yükleme ve yayınlama (GitHub Pages)

1. GitHub'da yeni bir depo (repository) oluşturun.
2. Bu klasördeki dosyaları depoya yükleyin (`index.html`, `firebase-config.js`,
   `README.md`, `.gitignore`, `LICENSE`).
3. Depoda **Settings → Pages** bölümüne gidin.
4. **Build and deployment → Source:** "Deploy from a branch" seçin; branch
   olarak `main` ve klasör olarak `/ (root)` seçip kaydedin.
5. Birkaç dakika içinde siteniz `https://KULLANICI-ADINIZ.github.io/DEPO-ADI/`
   adresinde yayında olur.

> Firebase'in web `apiKey` değeri gizli bir anahtar değildir; herkese açık
> sitelerde görünmesi normaldir. Güvenliği sağlayan, yukarıdaki Firestore
> kurallarıdır.

---

## İlk giriş

Site ilk açıldığında bir kez **"Yönetici hesabı oluştur"** ekranı gelir.
Buradan yöneticinin (Emir Güneykaya) kullanıcı adı ve parolasını belirleyin.
Sonraki kullanıcıları yalnızca bu yönetici hesabı, **Kullanıcı Yönetimi**
ekranından ekleyebilir.

---

## Güvenlik notu

Parolalar tarayıcıda SHA-256 ile özetlenerek saklanır ve düz metin tutulmaz.
Yine de bu, istemci tarafında çalışan pratik bir giriş sistemidir; banka
düzeyinde bir kimlik doğrulama değildir. Daha sıkı güvenlik gerektiğinde
**Firebase Authentication** (e-posta/parola) ile sunucu taraflı doğrulamaya
geçilmesi önerilir.

---

© Tüm hakları **Emir GÜNEYKAYA**'ya aittir.
