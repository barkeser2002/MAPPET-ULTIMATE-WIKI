# Çalışma İ8: Olay kaydı ve sayfalı liste

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](olay-kaydi.md) · [sonraki](olay-kaydi-3.md)

## Çözüm

```javascript
var ANAHTAR = "olay_kaydi", EN_COK = 200, SAYFA = 8;

function oku(c)
{
    try
    {
        var t = JSON.parse(String(c.getServer().getStates().getString(ANAHTAR)) || "[]");

        return Array.isArray(t) ? t : [];
    }
    catch (e) { return []; }
}

function yaz(c, tur, metin)
{
    var t = oku(c);

    t.push({ an: Date.now(), tur: String(tur), metin: String(metin).substring(0, 80) });

    if (t.length > EN_COK) t = t.slice(t.length - EN_COK);

    c.getServer().getStates().setString(ANAHTAR, JSON.stringify(t));
}

// player_login tetikleyicisi
function giris(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) yaz(c, "giriş", p.getName() + " girdi");
}

// başka scriptten: c.setValue("tur", ..), c.setValue("metin", ..), c.scheduleScript("kayit", "disardan", 1)
function disardan(c)
{
    yaz(c, c.getValue("tur") || "diğer", c.getValue("metin") || "");
}

function sureYaz(ms)
{
    var sn = Math.floor(ms / 1000);

    if (sn < 60) return sn + " sn";
    if (sn < 3600) return Math.floor(sn / 60) + " dk";
    if (sn < 86400) return Math.floor(sn / 3600) + " sa";

    return Math.floor(sn / 86400) + " gün";
}

function main(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) ac(c, p, 0);
}
```
