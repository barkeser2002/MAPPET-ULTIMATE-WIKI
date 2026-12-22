# atari.js — üst seviye kod

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ATARI BREAKOUT v2  -  Mappet script oyunu
//  Script adi: atari_breakout   (sonuna .js yazma)
//
//  main(c) -> oyunu acar (trigger / item / komut blogu / tusa bagla)
//
//  Kontroller:  A D / ok tuslari = hareket (basdikca hizlanir)
//               S / asagi ok = fren    SPACE = firlat / devam
//               P = duraklat   R = bastan basla   M = Arcade menusu
//
//  v2 yenilikleri:
//   - KASMA GIDERILDI: ekran 5 katmana bolundu (arka plan / tuglalar /
//     oynayan nesneler / skor paneli / yazilar). Her tick sadece top ve
//     raket gonderilir; skor ve tuglalar sadece degisince guncellenir.
//   - Zirhli tuglalar (2 vurus), 8 farkli seviye deseni
//   - Guc kapsulleri: G = genis raket, Y = yavas top, C = ekstra can
//   - Can kaybinda kirmizi flas, daha guzel raket / top / parcacik
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
// =====================================================================
var HUB = "arcade";                  // Arcade menu scriptinin adi
// ---------------------------------------------------------------- sabitler
var PW = 340, PH = 262;              // panel boyutu
var FW = 308, FH = 196;              // oyun alani
var FX = 16, FY = 40;                // oyun alaninin panel icindeki konumu
var COLS = 10, ROWS = 7;
var BW = 28, BH = 8, GAP = 2;        // tugla boyutu
var BX0 = 4, BY0 = 24;               // tugla bolgesi baslangici (alan icinde)
var PADW = 44, PADW_WIDE = 70, PADH = 5, PADY = FH - 18;
var BALL = 4;
var MAXV = 5.8, IMPULSE = 2.6, FRICTION = 0.9;
var ROWC = [0xff5252, 0xff9800, 0xffd740, 0x9ccc65, 0x26c6da, 0x5c6bc0, 0xab47bc];
var ROWPTS = [7, 6, 5, 4, 3, 2, 1];
var PU_COL = { G: 0x29b6f6, Y: 0x66bb6a, C: 0xef5350 };
```
