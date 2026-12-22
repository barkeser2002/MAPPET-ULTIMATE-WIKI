# amasyalihile.js — openMenu() (satır 79)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](openMenu.md) · [sonraki](openMenu-3.md)

```javascript
    // ===== SOL: HAREKET + YARDIMCI
    left.label("HAREKET").h(11).color(0x9575ff);
    left.toggle("Fly (Ucus)", on(st, "fly")).id("fly").h(14).tooltip("Cift space ile uc");
    slider(left, "Ucus hizi", "flyspeed", num(st, "flyspeed", 2), 1, 10);
    left.toggle("Speed (Hiz)", on(st, "speed")).id("speed").h(14);
    slider(left, "Yuruyus hizi", "walkspeed", num(st, "walkspeed", 1.5), 1, 5);
    left.toggle("NoFall (Dusme hasari yok)", on(st, "nofall")).id("nofall").h(14);
    left.label("YARDIMCI").h(11).color(0x9575ff);
    left.toggle("Gece gorusu", on(st, "nightvision")).id("nightvision").h(14);
    left.toggle("Item miknatisi", on(st, "magnet")).id("magnet").h(14).tooltip("6 blok icindeki itemleri sana ceker");

    // ===== SAG: SAVAS + GORSEL
    right.label("SAVAS").h(11).color(0xff5252);
    right.toggle("AutoClicker (nisan al-vur)", on(st, "aura")).id("aura").h(14)
         .tooltip("Baktigin canliya otomatik vurur");
    slider(right, "CPS", "cps", num(st, "cps", 8), 1, 20);
    slider(right, "Menzil (blok)", "reach", num(st, "reach", 4), 2, 6);
    right.label("GORSEL").h(11).color(0x40c4ff);
    right.toggle("Wallhack (Glow)", on(st, "glow")).id("glow").h(14)
         .tooltip("Duvar arkasi oyuncular parlar (herkes gorur)");
    right.toggle("Wallhack: mob'lar da", on(st, "glowmobs")).id("glowmobs").h(14);
    right.toggle("Radar (action bar)", on(st, "radar")).id("radar").h(14)
         .tooltip("Yakindaki oyuncular: isim, mesafe, yon");
    slider(right, "Tarama menzili", "range", num(st, "range", 32), 8, 48);

    // ===== ALT: butonlar
    var bar = outer.row(8);
```
