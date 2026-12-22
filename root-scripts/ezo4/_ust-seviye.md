# ezo4.js — üst seviye kod

[← ezo4.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  YEŞİL YUMRUK — ÖNÜNDE BELİRME & PÜSKÜRTME (Mappet 1.12.2)
// =====================================================================
//  KULLANIM : Bir oyuncuya (veya canlıya) bak ve main fonksiyonunu çalıştır
//             (Item / Tuş / Komut tetikleyicisi).
//  AKIŞ     : 1) Hedefin baktığı yönün 1 blok önüne geçersin
//             2) Animasyonlu yumruk + bol yeşil reddust particle çıkar
//             3) Hedef geriye püskürtülür ve 100 hasar alır
// =====================================================================
var CONFIG = {
    sahip:          "OyuncuAdi",   // boş "" bırakırsan herkes kullanabilir
    menzil:         35,        // hedef arama menzili
    onMesafe:       1.0,       // hedefin baktığı yönün kaç blok önünde belireceğin
    hasar:          100,       // yumrukta verilen hasar
    puskurtmeGucu:  2.4,       // geriye püskürtme yatay gücü
    puskurtmeYuk:   0.65,      // püskürtmede hafif yukarı ivme
    yumrukSure:     14,        // yumruk animasyonu süresi (tick)
    boyut:          64         // displayMorph ölçeği
};
var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];
var SES = {
    isinlanma: "minecraft:entity.endermen.teleport",
    savur:     "minecraft:entity.player.attack.sweep",
    yumruk:    "minecraft:entity.generic.explode",
    kemik:     "minecraft:entity.player.hurt",
    bas:       "minecraft:block.note.bass"
};
var T_RED = null;
// =====================================================================
//  CUSTOMPOSE MOTORU (Oyuncu yumruk animasyonu)
```
