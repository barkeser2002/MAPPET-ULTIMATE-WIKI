# Çalışma İ1: Enerji sistemi ve kütüphane scripti

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](enerji-sistemi.md) · [sonraki](enerji-sistemi-3.md)

```javascript
var ENERJI_MAX = 100, ENERJI_DOLUM = 5;      // saniyede 5

function enerjiOku(p)
{
    var st = p.getStates();

    if (!st.has("enerji_an")) return ENERJI_MAX;          // hiç harcamamış: dolu

    var saniye = Math.max(0, (Date.now() - st.getNumber("enerji_an")) / 1000);

    return Math.min(ENERJI_MAX, st.getNumber("enerji_deger") + saniye * ENERJI_DOLUM);
}

function enerjiYaz(p, deger)
{
    var st = p.getStates();

    st.setNumber("enerji_deger", Math.max(0, Math.min(ENERJI_MAX, deger)));
    st.setNumber("enerji_an", Date.now());
}

function enerjiHarca(p, miktar)
{
    var eldeki = enerjiOku(p);

    if (eldeki < miktar)
    {
        p.sendActionBar("§cEnerji yetmiyor: §f" + Math.floor(eldeki) + " / " + miktar);

        return false;
    }

    enerjiYaz(p, eldeki - miktar);
    enerjiGoster(p);

    return true;
}

function enerjiGoster(p)
{
    var e = Math.floor(enerjiOku(p)), dolu = Math.round(e / ENERJI_MAX * 20), cubuk = "";

    for (var i = 0; i < 20; i++) cubuk += (i < dolu ? "§b" : "§8") + "|";

    p.sendActionBar("§7Enerji " + cubuk + " §f" + e);
}
```

Kullanan script, `atilma.js`:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!enerjiHarca(p, 30)) return;

    var bakis = p.getLook();

    p.setMotion(bakis.x * 1.8, 0.25, bakis.z * 1.8);
}
```

`atilma.js.json` içinde kütüphane adı yazılır (panelde: scriptin ayarlarındaki kütüphane listesi):

```
{
    "GlobalLibrary": 0b,
    "Unique": 1b,
    "Libraries": [
        "enerji.js"
    ]
}
```
