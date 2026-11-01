# potion_rain.js — üst seviye kod

[← potion_rain.js](index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
// =====================================================================

var SCRIPT_ID = "potion_rain";

var PEPSI_URL = "https://share.bariskeser.com/pepsi.png";
var BK_URL    = "https://share.bariskeser.com/bariskafa.png";
// Barisin verdigi Pepsi item morph'u (doku share sunucusundan)
var PEPSI_ITEM = '{Transform:"",Texture:"' + PEPSI_URL + '",Name:"item",ForcedSettings:0b,' +
    'Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}}';

// Elle girilen sayilar: varsayilan / alt / ust sinir
var LIMITS = {
    count:    { def: 400, min: 1,   max: 2000, label: "Adet" },
    duration: { def: 10,  min: 1,   max: 120,  label: "Sure (sn)" },
    rate:     { def: 10,  min: 1,   max: 30,   label: "Hiz / tick" },
    height:   { def: 25,  min: 3,   max: 200,  label: "Yukseklik" },
    size:     { def: 1,   min: 0.2, max: 5,    label: "Boyut" },
    stay:     { def: 5,   min: 0,   max: 60,   label: "Kalma (sn)" },   // ors ve ok yerde bu kadar kalir
    radius:   { def: 8,   min: 1,   max: 50,   label: "Yaricap" },
    width:    { def: 16,  min: 1,   max: 100,  label: "En" },
    depth:    { def: 16,  min: 1,   max: 100,  label: "Boy" }
};

var MIN_Y             = 2;
var MAX_Y             = 250;   // spawn 0-255 disinda olusmaz
var LOOK_DIST         = 60;
var SAFE_RADIUS       = 5;     // splash etkisi 4 blok; 5 blok bosluk guvenli
var TNT_POWER         = 2.5;   // patlama gucu (etki ~5 blok); blok KIRMAZ
var COOLDOWN_MS       = 3000;
var CLICK_DEBOUNCE_MS = 350;   // basili tutulan / cift tetiklenen sag tiki yut
var SPIN_STEP_TICKS   = 5;     // donme: 4 x 90 derece, 5'er tick = saniyede 1 tur

// Oyuncu state anahtarlari (kalici)
```
