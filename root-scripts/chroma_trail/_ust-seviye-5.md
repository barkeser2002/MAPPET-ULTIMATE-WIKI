# chroma_trail.js — üst seviye kod

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
// Java metodlarinin .apply'i yok: dogrudan obj[ad](...) ile cagrilir.


// Orijinal blogu geri koy.
//   1  : yazildi (ve okununca dogrulandi)
//   0  : yerinde baska bir blok var, dokunulmadi / orijinal artik yok
//  -1  : dunya/chunk yuklenemedi, piston tasiyor ya da yazi tutmadi -> tekrar dene
// strict: sadece yerinde hala iz blogu varsa yaz (bayat listeler icin)


// Kayitli listeyi geri koy; geri konamayanlari (-1) dondurur.
// Claim baskasindaysa atlanir (onun canli izi). Claim owner'daysa blok
// kesin bizimdir (kirilmissa da geri konur); claim yoksa strict uygulanir.


// Sunucu acildiktan sonraki ilk cagrida: onceki oturumdan kalan tum izleri
// geri koy. Server state'ler sadece temiz kapanista diske yazildigi icin
// cokme sonrasi bu liste bayat olabilir: strict (sadece iz blogu duruyorsa).


// Bu oyuncunun loop'u calismiyorsa ondan kalan her seyi geri koy:
// server state'teki liste (olu loop / restart) ve oyuncu verisindeki
// cokme yedegi. Yedek sadece onceki bir oturumdan kalmissa ve o oturumda
// bayat oldugu isaretlenmediyse oynatilir.


// =====================================================================
//  ENTRY
// =====================================================================


// Global trigger "Player: logged in"


// Global trigger "Block: broken by a player" — iz bloklari kirilamaz


// =====================================================================
//  AC / KAPAT / TEMIZLE
// =====================================================================
// Hata varsa metin, yoksa null doner




// =====================================================================
```
