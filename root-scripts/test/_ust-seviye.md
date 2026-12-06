# test.js — üst seviye kod

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  EZOIC OS v2.0 — RP BILGISAYAR MENUSU (Mappet 1.12.2 / Nashorn)
// =====================================================================
//  KURULUM:
//   1) Bu dosyayi Mappet'e "bilgisayar" adiyla kaydet.
//   2) Bir item / key / command tetikleyicisine bagla -> main(c) calisir.
//   3) Sunucu haberi eklemek icin ayri bir tetikleyiciye haberEkle(c)
//      fonksiyonunu bagla. Ornek argumanlar:
//         "Sehir|Belediye Duyurusu|Yeni RP bolgesi acildi."
//         "Guvenlik|Asayis Raporu|Merkez caddede devriye siklastirildi."
//         "Ekonomi|Piyasa Bulteni|Esnaf kayitlari basladi."
//      Arguman yoksa varsayilan bir haber eklenir.
//
//  NOTLAR:
//   - Her oyuncunun dosyalari, mailleri, cizimleri ve ayarlari ayridir.
//   - Mailler cevrimici olmayan oyunculara da birakilir.
//   - Tum veriler mappet global storage + oyuncu state'leri uzerinde tutulur.
//   - Bu script ES5'tir; let/const/arrow/template literal kullanilmaz.
// =====================================================================

var CONFIG = {
    pcW: 720,
    pcH: 460,
    topH: 26,
    taskH: 38,
    maxMail: 80,
    maxDosya: 120,
    maxHaber: 60,
    maxGaleri: 24,
    maxUndo: 12,
    tuvalW: 24,
    tuvalH: 16,
    tuvalPx: 16,
    surum: "3.0"
};

var W = CONFIG.pcW;
var H = CONFIG.pcH;
var TOP = CONFIG.topH;
var TASKH = CONFIG.taskH;
var GOVDE_H = H - TOP - TASKH;

var WIN_X = 8;
var WIN_Y = 32;
var WIN_W = W - 16;
var WIN_H = H - TASKH - WIN_Y - 6;
var APP_X = WIN_X + 6;
var APP_Y = WIN_Y + 26;
var APP_W = WIN_W - 12;
var APP_H = WIN_H - 32;

var RENKLER = [
    0xffffffff, 0xffd9d9d9, 0xff8c8c8c, 0xff1a1a1a,
    0xffef4444, 0xfff97316, 0xfffbbf24, 0xff84cc16,
```
