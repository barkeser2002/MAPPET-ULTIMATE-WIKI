# animasyonamasyali.js — üst seviye kod

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
// ---------------------------------------------------
//  POZ PARAMETRELERİ (niyet cinsinden; işaretler yazarken uygulanır)
//   ay: kalça yüksekliği (piksel)      arx/ary/arz: gövde+bacak eğimi (anchor): öne / dönme / yana yatma
//   bx/by/bz: gövde (sadece burulma ve yana sallanma önerilir)   hx/hy/hz: kafa
//   rax/ray/raz: sağ kol (ileri kaldır / dönme / dışa aç)         lax...: sol kol
//   rlx/rly/rlz: sağ bacak (ileri / dönme / dışa aç)              llx...: sol bacak
//   ka: 0..1 "eller arkada" (Doom) ağırlığı      kom: 0..1 öne eğilirken bacakları dik tutma oranı
//   tb: 1 ise karakterin kendi pozu taban alınır
// ---------------------------------------------------
var PARAMETRELER = ["tb", "ka", "kom", "ay", "arx", "ary", "arz", "bx", "by", "bz", "hx", "hy", "hz", "rax", "ray", "raz", "lax", "lay", "laz", "rlx", "rly", "rlz", "llx", "lly", "llz"];
// ---------------------------------------------------
//  ANİMASYONLAR (DOOM)
//  d.t: zaman (tick)   d.faz: adım fazı   d.vs: yatay hız (blok/tick)
//  d.vy: dikey hız     d.dyaw: dönüş hızı (derece/tick)
//  Öne eğilmeler anchor ile yapılır; bacaklar "kom" ile dik tutulur (gövde-bacak kopmaz).
// ---------------------------------------------------
var DURUM_ADLARI = {
    bekle: "Doom Duruşu", yuru: "İmparatorluk Yürüyüşü", kosu: "Hücum Koşusu", egil: "Pusu", egil_yuru: "Pusu Yürüyüşü",
    hover: "Levitasyon", ucus: "Uçuş", hizli: "Hızlı Uçuş", yukselis: "Roket Yükseliş", dalis: "Dalış", slam: "ÇAKILIŞ + ŞİMŞEK",
    kalkis: "Kalkış", inis: "Yumuşak İniş", ziplama: "Sıçrama", dusme: "Düşme", yuz: "Yüzme"
};
```
