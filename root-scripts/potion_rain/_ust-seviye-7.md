# potion_rain.js — üst seviye kod

[← potion_rain.js](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
        at(ui.button(pick(!cfg.timed, "Adet")).id("timed0"), 12, 62, 76, 20).tooltip("Toplam adet kadar yagar", 1);
        at(ui.button(pick(cfg.timed, "Sure")).id("timed1"), 92, 62, 76, 20).tooltip("Sure boyunca devamli yagar", 1);
        at(ui.button(pick(cfg.mode === 0, "Baktigim")).id("mode0"), 172, 62, 76, 20).tooltip("60 bloga kadar baktigin yer", 1);
        at(ui.button(pick(cfg.mode === 1, "Etrafim")).id("mode1"), 252, 62, 76, 20).tooltip("Seninle hareket eder", 1);
        at(ui.button(pick(cfg.shape === 0, "Daire")).id("shape0"), 12, 86, 76, 20);
        at(ui.button(pick(cfg.shape === 1, "Kare")).id("shape1"), 92, 86, 76, 20);

        // 3 x 3: adet/sure/hiz, yukseklik/boyut/kalma, yaricap/en/boy
        var order = ["count", "duration", "rate", "height", "size", "stay", "radius", "width", "depth"];
        for (i = 0; i < order.length; i++) {
            numBox(ui, order[i], cfg[order[i]], 12 + (i % 3) * 108, 112 + Math.floor(i / 3) * 38);
        }
        at(ui.label("§8Kalma: ors ve oklar yerde bu kadar saniye kalip silinir."), 12, 228, 316, 12);
    } else {
        at(ui.label("§7Skin §8(URL ya da b.a:... yolu) - Karakter Skin turu"), 12, 62, 316, 12);
        at(ui.textbox(cfg.skin, 512).id("t_skin"), 12, 75, 316, 20)
            .tooltip("Fred modeli bu skinle bas asagi duser", 1);
        at(ui.label("§7Ozel morph NBT §8(Blockbuster morph menusunden kopyala)"), 12, 104, 316, 12);
        at(ui.textbox(cfg.morph, 8192).id("t_morph"), 12, 117, 316, 20)
            .tooltip("Ozel Morph turu bu morph'u dusurur", 1);
        at(ui.label("§8Ikisinde de yere degince secili iksir patlar (Iksir sekmesi)."), 12, 146, 316, 12);
```
