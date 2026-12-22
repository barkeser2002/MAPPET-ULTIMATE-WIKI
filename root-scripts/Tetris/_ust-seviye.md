# Tetris.js — üst seviye kod

[← Tetris.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  TETRIS  -  Mappet script oyunu
//  Script adi: tetris   (sonuna .js yazma)
//
//  main(c) -> oyunu acar (trigger / item / komut blogu / tusa bagla)
//
//  Kontroller:  A D / sol sag ok = hareket     S / asagi ok = yavas dus
//               W / yukari ok / X = dondur     Z = ters dondur
//               SPACE = hizli dus (hard drop)  C = parcayi sakla (hold)
//               P = duraklat   R = bastan basla   M = Arcade menusu
//
//  Ozellikler: 7-bag rastgele parca dagitimi, hayalet parca, hold,
//  3 siradaki parca, duvar itme (wall kick), kilit gecikmesi, satir
//  silme animasyonu, kombo + back-to-back bonusu, seviye hizlanmasi.
//
//  Kasmaz: ekran 6 katmana bolunmustur. Her dongude sadece hareket eden
//  parca gonderilir, yerlesen bloklar sadece parca kilitlenince guncellenir.
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
// =====================================================================
var HUB = "arcade";                 // Arcade menu scriptinin adi
// ---------------------------------------------------------------- sabitler
var PW = 300, PH = 272;             // panel boyutu
var CS = 11;                        // hucre boyutu (piksel)
var NC = 10, NR = 22, HID = 2;      // sutun, toplam satir, gizli satir
var BX = 94, BY = 36;               // tahtanin panel icindeki konumu
var LOOP = 2;                       // oyun dongusu: 2 tick (saniyede 10)
var LOCK_LOOPS = 5;                 // yere degdikten sonra kilitlenme gecikmesi
var COL = [0, 0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350, 0x5c6bc0, 0xffa726];
// 1=I 2=O 3=T 4=S 5=Z 6=J 7=L
var BASE = [
    null,
```
