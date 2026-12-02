const temaButonu = document.getElementById("temaButonu");
// Kullanıcı butona bastığında sayfanın temasını değiştirir.
// Karanlık ve aydınlık mod arasında geçiş yapılmasını sağlar.
function temaDegistir() {
  const karanlikMod = document.body.classList.toggle("dark-mode");

  if (karanlikMod) {
    temaButonu.textContent = "☀️ Aydınlık Mod";
  } else {
    temaButonu.textContent = "🌙 Karanlık Mod";
  }

  temaButonu.setAttribute("aria-pressed", String(karanlikMod));
}

temaButonu.addEventListener("click", temaDegistir);
const form = document.getElementById("iletisimFormu");
const formSonuc = document.getElementById("formSonuc");
// Formdaki alanların boş olup olmadığını ve e-posta adresini kontrol eder.
// Girilen bilgilere göre kullanıcıya hata veya başarı mesajı gösterir.
function formDogrula(event) {
  event.preventDefault();

  const ad = document.getElementById("ad").value.trim();
  const email = document.getElementById("email").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();
  const emailKontrol = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (ad === "" || email === "" || mesaj === "") {
    formSonuc.textContent = "Lütfen tüm alanları doldurunuz.";
    formSonuc.className = "hata";
  } else if (!emailKontrol.test(email)) {
    formSonuc.textContent = "Lütfen geçerli bir e-posta adresi giriniz.";
    formSonuc.className = "hata";
  } else {
    formSonuc.textContent = "Form doğrulaması başarılı! Bilgileriniz kaydedilmedi.";
    formSonuc.className = "basarili";
    form.reset();
  }
}

form.addEventListener("submit", formDogrula);
const sozButonu = document.getElementById("sozButonu");
const motivasyonSozu = document.getElementById("motivasyonSozu");

const sozler = [
  "Her küçük adım gelişimin bir parçasıdır.",
  "Kendine karşı anlayışlı ol.",
  "Değişim, farkındalıkla başlar.",
  "Dinlenmek de gelişimin bir parçasıdır.",
  "Kendi hızında ilerlemek yeterlidir.",
  "Duygularını anlamak, kendini tanımaktır."
];
// Listedeki motivasyon sözlerinden rastgele birini ekranda gösterir.
// Aynı sözün art arda gösterilmesini engeller.
function yeniSozGoster() {
  let rastgeleSoz = sozler[Math.floor(Math.random() * sozler.length)];

  if (rastgeleSoz === motivasyonSozu.textContent.trim()) {
    const sira = sozler.indexOf(rastgeleSoz);
    rastgeleSoz = sozler[(sira + 1) % sozler.length];
  }

  motivasyonSozu.textContent = rastgeleSoz;
}

sozButonu.addEventListener("click", yeniSozGoster);
