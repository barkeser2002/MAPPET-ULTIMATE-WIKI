# Titanpoweramasyali.js — üst seviye kod

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  TITAN POWER  -  Mappet script (server-side)
//  Dosya adi: titan_power.js
//
//  Ne yapar?
//   Titan Power ACIKKEN, yetkili oyuncu (OyuncuAdi) her yumruk attiginda
//       /mp event trigger @p ChosenOneAtesParcala
//   komutu calisir. KAPALIYKEN hicbir sey olmaz, yumruk normaldir.
//
//  Fonksiyonlar:
//   main(c)   -> Titan Power'i ACAR / KAPATIR (bir tusa bagla)
//   ac(c)     -> sadece acar            kapat(c) -> sadece kapatir
//   yumruk(c) -> Mappet'in SALDIRI / HASAR olayina bagla (komutu bu tetikler)
//   panel(c)  -> GUI panelini acar (durum, ayarlar, tani, rehber)
//
//  Kurulum ozeti:
//   1) main'i bir TUSA bagla (ac/kapat)
//   2) yumruk'u Mappet'te oyuncunun saldiri/hasar olayina bagla
//   3) Panel > Olaylar > Kalibrasyon ile bir kez "saldiran kim" ogret
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================
var CFG = {
    yetkililer: ["oyuncuadi"],      // Titan Power'i acip kapatabilen / tetikleyebilen isimler
    komut: "mp event trigger @p ChosenOneAtesParcala",   // yumrukta calisacak komut (basinda / olmadan)
    oyuncuOlarak: true,            // true: komut "execute <oyuncu> ~ ~ ~ ..." ile OyuncuAdi'nin konumundan calisir
                                   //       (@p = ona en yakin oyuncu = kendisi). false: komut oldugu gibi calisir
    rol: "subject",                // olayda saldiran kimdir: subject | object | auto (kalibrasyon ogrenir)
    bekleme: 150,                  // ayni yumrugun iki kez tetiklenmesini onleyen bekleme (ms)
```
