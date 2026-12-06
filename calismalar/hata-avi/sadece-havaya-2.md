# Hata avı H12: Yere bakınca çalışmayan eşya

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sadece-havaya.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (c.getValue("block") !== null) c.cancel();

    p.applyPotion(mappet.getPotion("speed"), 200, 1, false);
    p.sendActionBar("§bHız 10 saniye açık.");
}
```

## Ders

- "Tıkla ve çalışsın" türündeki her eşyada aynı bloğu üç tetikleyiciye de koy.
- Yalnızca havaya tıklamayı bilerek seçmek de mümkündür (sandık açarken yanlışlıkla tetiklenmesin diye). O zaman bunu eşyanın açıklamasına yaz ki oyuncu bilsin.
- "Bazen çalışmıyor" şikâyetinde önce koşulu bul: nerede, neye bakarken, hangi elde. Rastgele görünen hataların çoğu, fark edilmemiş bir koşuldur.
- Eşyayı denerken üç durumu da dene: göğe bak, yere bak, bir moba bak.
