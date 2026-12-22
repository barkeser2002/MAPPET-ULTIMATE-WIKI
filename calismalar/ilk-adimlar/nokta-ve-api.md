# İlk adım A5: Nokta ne demek: nesneler ve API sayfası okuma

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](nokta-ve-api-2.md)

**Süre:** 20 dk · **Önceki:** [A4](degiskenler.md) · **Sonraki:** [A6](karar-verme.md)

## Nokta "onun" demektir

`p.getName()` "`p`'nin adını ver" diye okunur. Noktanın solunda bir **nesne**, sağında o nesnenin yapabildiği bir iş, yani **yöntem** vardır. Parantez "şimdi yap" demektir ve içine yöntemin istediği bilgiler yazılır.

```javascript
function main(c)
{
    var p = c.getSubject();        // oyuncu nesnesi
    var pos = p.getPosition();     // konum nesnesi: x, y, z
    var dunya = c.getWorld();      // dünya nesnesi

    p.send("§7Yerin: §f" + Math.floor(pos.x) + ", " + Math.floor(pos.y) + ", " + Math.floor(pos.z));
    p.send("§7Yağmur var mı: §f" + dunya.isRaining());

    p.setHp(p.getMaxHp());         // canı doldur
    dunya.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z);
}
```

İki tür yöntem var:

- **Soranlar** bir cevap verir: `getName()`, `getHp()`, `isRaining()`. Cevabı ya bir kutuya koyarsın ya hemen kullanırsın.
- **Yapanlar** bir şeyi değiştirir: `setHp(20)`, `send("...")`.

Adın başı ipucudur: `get` ver, `set` ayarla, `is` ve `has` evet ya da hayır.

`pos.x` parantezsizdir, çünkü o bir iş değil, konumun içinde duran bir değerdir.
