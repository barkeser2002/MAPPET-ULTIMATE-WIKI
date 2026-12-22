# lokipaket.js — üst seviye kod

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
var INIS_MIN_HAVA = 6;        // Ucustan inince inis animasyonu icin en az bu kadar tick havada kalinmali
var SERT_INIS_HAVA = 24;      // Ucmadan bu kadar tick havada kalinirsa (yuksekten dusme) da inis oynar
var SGN_KOL_Y = 1;            // +1: Loki selaminda sag el goguse dogru capraz gelir (ters ise -1)
var EFEKT = true;             // Hizli ucusta iz efekti, inis tozu
var SES = true;               // Inis sesi
var MESAJ = true;             // Acilis / kapanis sohbet bildirimi
var HIZ_GOSTER = false;       // true: actionbar'a hizlari yazar (esikleri ayarlamak icin)
var DEBUG = false;            // true: durum degisimlerini actionbar'a yazar
// Oyuncu hicbir morph'ta degilse ve okunamiyorsa kullanilacak yedek morph (bos = kullanma)
var YEDEK_MORPH = '';
var K_AKTIF = "loki_aktif";   // Oyuncu state: paket acik mi
var K_LOOP = "loki_loop";     // Oyuncu state: dongu kimligi
var K_NABIZ = "loki_nabiz";   // Oyuncu state: dongunun son calisma zamani
var K_ORIJ = "loki_orijinal"; // Oyuncu state: paketten onceki morph (geri donmek icin)
var K_ANIM = "loki_anim";     // Oyuncu state: karakterin kaydedilen Animation blogu
// Varsayilan Alex/Steve pozu (morph'ta CustomPose yoksa kullanilir)
var UZUV_SIRASI = ["anchor", "body", "head", "left_arm", "right_arm", "left_leg", "right_leg", "bodywear", "left_armwear", "right_armwear", "left_legwear", "right_legwear", "outer"];
var ALEX_P = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0],
    left_arm: [5.5, -2, 0], right_arm: [-5.5, -2, 0], left_leg: [2, -12, 0], right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0], left_armwear: [0, -4, 0], right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0], right_legwear: [0, -6, 0], outer: [0, 4, 0]
};
```
