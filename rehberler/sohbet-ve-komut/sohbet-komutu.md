# Rehber: Sohbet komutu yazma

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sohbet-komutu-2.md)

Oyuncu sohbete bir şey yazdığında `player_chat` tetikleyicisi çalışır. Script bu tetikleyiciye bağlanır (Mappet panosu, sunucu ayarları, tetikleyiciler), mesajı okur ve komut gibi yorumlar.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var msg = String(c.getValue("message") || "").trim();

    if (msg.charAt(0) !== ".") return;          // komut değil, dokunma

    c.cancel();                                 // sohbette görünmesin

    var parca = msg.substring(1).split(/\s+/);
    var komut = parca[0].toLowerCase();

    if (komut === "birak") birak(c, p);
    else if (komut === "koru") koru(c, p);
    else if (komut === "ver") ver(c, p, parca[1], Number(parca[2]));
    else p.send("§cBilinmeyen komut: ." + komut);
}
```

En sık yapılan hata sıradadır: `birak.js` önce `c.cancel()` çağırıp sonra mesaja bakar, bu yüzden tetikleyiciye bağlandığında komut olmayan her mesajı da yutar. Önce "bu benim komutum mu" diye bak, yalnızca öyleyse iptal et.

Önek seçimi: `/` ile başlayanlar gerçek komuttur ve bu tetikleyiciye gelmez. Nokta, ünlem ya da artı gibi bir önek kullan.

Türkçe harfler: oyuncu `.bırak` da yazabilir `.birak` da. İkisini de kabul et ya da karşılaştırmadan önce harfleri sadeleştir:

```javascript
function sade(s)
{
    return String(s).toLowerCase()
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c");
}
```

Değerleri sına: `Number("abc")` sayı değildir, eksik parça `undefined` gelir.
