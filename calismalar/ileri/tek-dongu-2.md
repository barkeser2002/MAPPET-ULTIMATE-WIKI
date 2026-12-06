# Çalışma İ4: Tek döngü, çok bölge

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](tek-dongu.md) · [sonraki](tek-dongu-3.md)

## Çözüm

```javascript
var LISTE = "sifa.bolgeler", NABIZ = "sifa.nabiz", ARALIK = 10, EN_COK = 20;

function bolgeler()
{
    var ham = mappet.get(LISTE);

    if (!ham) return [];

    try { return JSON.parse(String(ham)); }
    catch (e) { return []; }
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var liste = bolgeler(), pos = p.getPosition();

    if (liste.length >= EN_COK) { p.sendActionBar("§cÇok fazla bölge var, biraz bekle."); return; }

    liste.push({ x: pos.x, y: pos.y, z: pos.z, r: 4, bitis: Date.now() + 15000 });
    mappet.set(LISTE, JSON.stringify(liste));

    donguyuSagla(c);
}

function donguyuSagla(c)
{
    var simdi = Number(c.getWorld().getTotalTime());
    var nabiz = Number(mappet.get(NABIZ) || 0);

    if (nabiz > 0 && simdi - nabiz <= ARALIK * 2) return;      // döngü yaşıyor

    mappet.set(NABIZ, simdi);
    c.scheduleScript(1, function (e) { tur(e); });
}
```
