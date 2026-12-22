# Örnek: Susuzluk

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](susuzluk-2.md) · [sonraki](susuzluk-4.md)

## Kod (devam)

```javascript
// Su şişesine sağ tık: normal içme süresini beklemeden içer
function ic(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) !== "main") return;

    var e = p.getMainItem();

    if (e.isEmpty() || String(e.getItem().getId()) !== "minecraft:potion" || !e.hasData()) return;
    if (String(e.getData().getString("Potion")) !== "minecraft:water") return;       // iksirlere karışma

    var st = p.getStates();

    c.cancel();

    if (suOku(st) > 95) { p.sendActionBar("§7Susamadın."); return; }

    e.setCount(e.getCount() - 1);
    p.setMainItem(e.getCount() > 0 ? e : mappet.createItem("minecraft:air", 0));
    p.giveItem(mappet.createItem("minecraft:glass_bottle", 1), false, true);
    st.setNumber("rp_su", Math.min(100, suOku(st) + SISE));
    p.playStaticSound("minecraft:entity.generic.drink", 0.8, 1);
    p.sendActionBar(cubuk(st.getNumber("rp_su")));
}

// Açlık gibi su da yeniden doğunca dolar. Girişte doldurma: çıkıp girmek bedava su olurdu
function dogus(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) p.getStates().setNumber("rp_su", 100);
}
```

## Ayarlar

- `AZALMA`: beş saniyede giden su. 0.5 iken dolu değer yaklaşık 16 dakika yeter.
- `KOSU_CARPANI`: koşarken azalmanın çarpanı.
- `SISE`: bir şişe suyun verdiği değer.

`Frequency` değerini değiştirirsen `AZALMA`yı da aynı oranda değiştir. 120 tick süren yavaşlık da `Frequency`den uzun kalmalı, yoksa etki kesik kesik gelir.

## Nasıl çalışır

- Sayaç her oyuncu için ayrı zamanlayıcı kurmaz. Tek `server_tick` bloğu beş saniyede bir herkesi dolaşır.
