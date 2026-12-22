# athenaarena2.js — üst seviye kod

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  ATHENA STORE v3  -  Aksesuar & Model Magazasi (Mappet GUI)
//  Script adi: athena_store   (Mappet panelinde sonuna .js yazma)
//
//  main(c) -> magazayi acar (trigger / item / komut blogu / tusa bagla)
//
//  Kontroller:  Fare = kategori / urun / kalp / ok / sekme      ESC = kapat
//               ok tuslari / WASD = gezin     ENTER = ac / SaticiAdi'a bildir
//               BACKSPACE = geri   F = favori   V = gorunum   1-4 / TAB = kategori
//
//  FOTOGRAFLAR: Ekran goruntulerindeki karakterler arka plandan ayrildi,
//  yuksek cozunurluklu piksel-sanat olarak script icine gomuldu; zemin,
//  isik ve parlamalar gercek degrade ile cizilir (ayri dosya gerekmez).
//  Daha da net gormek istersen athena_store_resimler.zip icindeki 288x288
//  PNG'leri bir siteye yukle (Blockbuster URL destegi) ve IMG_BASE'e klasor
//  adresini yaz:   var IMG_BASE = "https://siten.com/athena/";
//  Tek urun icin  img  (ve cok gorunumlu urunlerde views[].img) alanina tam
//  URL / resource yolu da yazabilirsin. Bos birakirsan gomulu resim kullanilir.
//
//  Yeni urun eklemek: ITEMS listesine ayni bicimde bir kayit ekle (thumb
//  anahtari THUMBS icindeki bir resim olmali ya da img alani dolu olmali).
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
//  Nashorn (ES5) uyumlu.
// =====================================================================
var CONTACT = "SaticiAdi";                         // fiyat icin gorusulecek kisi (oyuncu adi)
var NOTE = ["Fiyat Almak \u0130\u00e7in", "SaticiAdi \u0130le", "G\u00f6r\u00fc\u015f\u00fcn"];
var NOTIFY_COOLDOWN = 45000;                    // "SaticiAdi'a bildir" bekleme suresi (ms)
```
