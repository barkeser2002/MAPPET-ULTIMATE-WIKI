# Rehber: Sağ tıkın üç tetikleyicisi

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sag-tik.md)

## Tıklanan şeye göre davranma

Üç tetikleyiciyi tek scriptte ayırmak mümkündür: varlığa tıklamada object doludur, bloğa tıklamada `block` değeri gelir. `YaninaIsinlama.js` yalnızca bloğa tıklamaya, `Isinlan.js` yalnızca havaya tıklamaya bağlanmıştır; biri tıklanan bloğun yanına, öteki bakılan yöne ışınlar.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var hedef = c.getObject();

    if (hedef) { p.send("§eHedef: §f" + hedef.getName()); return; }

    var blok = c.getValue("block");

    if (blok !== null)
    {
        p.send("§eBlok: §f" + blok + " §7(" + c.getValue("x") + ", "
            + c.getValue("y") + ", " + c.getValue("z") + ")");
        return;
    }

    p.send("§7Boşluğa tıkladın.");
}
```

Uzaktaki hedefi seçmek için tetikleyicinin object değerine güvenme; o yalnızca erişim mesafesindeki (birkaç blok) varlığı verir. Uzak hedef [bakılan varlık](../hedefleme/bakilan-varlik.md) tarifindeki ışın izlemeyle bulunur.

Kaynak scriptler: [`TP.js`](../../scripts/TP/index.md), [`KilikDegistirflex.js`](../../scripts/KilikDegistirflex/index.md), `Isinlan.js`, `YaninaIsinlama.js`
