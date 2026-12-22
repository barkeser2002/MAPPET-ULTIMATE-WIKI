# Çalışma O10: Korumalı bölge

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](korumali-bolge.md) · [sonraki](korumali-bolge-3.md)

## Çözüm

```javascript
var BOLGELER = [
    { ad: "Doğuş alanı", a: [-40, 0, -40], b: [40, 255, 40], izinli: ["YoneticiBir"] },
    { ad: "Pazar", a: [120, 60, 15], b: [80, 90, -25], izinli: ["YoneticiBir", "PazarSorumlusu"] }
];

function icinde(b, x, y, z)
{
    var n = [x, y, z];

    for (var i = 0; i < 3; i++)
    {
        if (n[i] < Math.min(b.a[i], b.b[i]) || n[i] > Math.max(b.a[i], b.b[i])) return false;
    }

    return true;
}

function bolgeBul(x, y, z)
{
    for (var i = 0; i < BOLGELER.length; i++)
    {
        if (icinde(BOLGELER[i], x, y, z)) return BOLGELER[i];
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var b = bolgeBul(Number(c.getValue("x")), Number(c.getValue("y")), Number(c.getValue("z")));

    if (!b || b.izinli.indexOf(String(p.getName())) !== -1) return;

    c.cancel();
    uyar(p, b.ad);
}

function uyar(p, ad)
{
    var st = p.getStates(), simdi = Date.now();

    if (simdi - st.getNumber("bolge_uyari") < 2000) return;

    st.setNumber("bolge_uyari", simdi);
    p.sendActionBar("§cBurası korumalı: §f" + ad);
}
```
