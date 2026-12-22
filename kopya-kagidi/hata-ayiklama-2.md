# Kopya kâğıdı: Hata ayıklama

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](hata-ayiklama.md) · [sonraki](hata-ayiklama-3.md)

## Değeri doğru yazdırma

| Değer | Yazdırma |
| --- | --- |
| Yazı ya da sayı | `p.send("[" + ad + "] " + typeof ad)`; köşeli parantez boş yazıyı ve boşluğu gösterir |
| JavaScript nesnesi, dizisi | `JSON.stringify(o)`; yoksa `[object Object]` görürsün |
| Java listesi | `liste.size()` ve `liste.get(0)` |
| Konum | `Math.floor(s.x) + " " + Math.floor(s.y) + " " + Math.floor(s.z)` |
| Eşya | `esya.serialize().stringify()` |
| NBT | `nbt.stringify()`, anahtarlar `nbt.keys()` |
| State'lerin hepsi | `/mp state print @s`, sunucununki `/mp state print ~` |
| Bilinmeyen Java nesnesi | `mappet.dump(nesne, true)`: alanlarını yazar; `null` verme |

## Ara noktalar

```javascript
var DEBUG = true;

function iz(c, no, deger)
{
    if (DEBUG) c.send("§8[" + no + "] §7" + deger);
}

function main(c)
{
    var p = c.getSubject();

    iz(c, 1, "özne " + (p ? p.getName() : "yok"));

    if (!p || !p.isPlayer()) return;

    var hedef = p.rayTrace(20).getEntity();

    iz(c, 2, "hedef " + (hedef ? hedef.getEntityId() : "yok"));

    if (!hedef) return;

    hedef.damageAs(p, 4);
    iz(c, 3, "can " + hedef.getHp());
}
```

- Son görünen numara ile ilk görünmeyen numara arasına bak.
- Hiçbiri görünmüyorsa script çalışmıyordur: ad, fonksiyon adı ya da tetikleyici yanlış.
- Hepsi görünüyor ama sonuç yanlışsa sorun değerdedir. Yazdırılan sayıya inan, beklediğine değil.
- Bitince `DEBUG = false`; satırları silmene gerek yok.
