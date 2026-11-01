# MercanRey1.js — üst seviye kod

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
var RANGE = 44;
var DURATION = 80;
var INTERVAL = 5;
var STATE_KEY = "rey_perspectiva_probabilidad_state";
var LAST_KEY_PREFIX = "rey_perspectiva_probabilidad_last_";

var ARCHETYPES = [
    {
        id: "divior_harkos",
        aliases: ["divior", "harkos", "elharkos", "el harkos"],
        label: "Divior/Harkos sinifi",
        tags: ["tft_staff", "teleport", "spine", "golden_gauntlet", "caliburn", "resetting", "abyss", "shapeshift", "hologram", "flight", "grave"],
        action: "TFT asa, spine gun veya kirmizi asa ile baglama/yanina cekme",
        counter: "hologram mi diye dogrula, spine hattini boz, abyss kapisini hesapla"
    },
    {
        id: "miskel",
        aliases: ["miskel"],
        label: "Miskel manipulasyon sinifi",
        tags: ["mind_read", "illusion", "black_dimension", "portal", "inventory_access", "flight", "shapeshift", "immortal_zone"],
        action: "akil okuyup siyah/manipulasyon boyutuna cekme",
        counter: "isteklerini sakla, portal acisini kes, inventory erisimini bekle"
    },
    {
        id: "bhiro",
        aliases: ["bhiro", "bhior", "b hiro"],
        label: "BHiro halka/beam sinifi",
        tags: ["red_circle", "beam", "aoe_beams", "white_staff", "spine", "golden_fist", "rubber_bind", "caliburn", "resetting", "hologram", "flight", "disappear"],
        action: "kirmizi daire, beam veya spine gun ile hareketi kapatma",
        counter: "dairenin merkezini terk etmeden once kilit boz, spine atisini baitle"
    },
    {
        id: "kernel_damien",
        aliases: ["kernelgrave", "kernel", "damien", "d_4", "grave"],
        label: "Kernel/Damien data sinifi",
```
