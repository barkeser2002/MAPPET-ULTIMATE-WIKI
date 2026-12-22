# soldierboy.js — bilesikVYak() (satır 386)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bilesikVYak-2.md)

```javascript
// kalici guc silme
function bilesikVYak(c, owner, h, ayar, sayac)
{
    var hs = h.getStates();
    var ad = String(h.getName());
    var w = h.getWorld();
    var pos = h.getPosition();
    var i;

    hs.setNumber("cv_yok", 1);
    hs.setNumber("cv_ts", simdi());
    hs.setString("cv_by", String(owner.getName()));

    for (i = 0; i < AYAR.sifirlanacak.length; i++) hs.reset(AYAR.sifirlanacak[i]);

    for (i = 0; i < AYAR.pozitifEfektler.length; i++) efektAl(h, AYAR.pozitifEfektler[i]);

    try { h.unlockPosition(); h.unlockRotation(); } catch (e1) { }

    if (AYAR.morphSifirla) { try { h.setMorph(null); } catch (e2) { } }

    for (i = 0; i < AYAR.ekKomutlar.length; i++)
    {
        try { c.executeCommand("/" + String(AYAR.ekKomutlar[i]).replace(/\{player\}/g, ad)); } catch (e3) { }
    }

    // sok: yenilgi hissi
    efektVer(h, "weakness", 400, 1);
    efektVer(h, "slowness", 100, 1);
    efektVer(h, "nausea", 160, 0);

    // elektrik mavisi bosalma: kandaki Bilesik V yaniyor
    for (i = 0; i < 70; i++)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(0.2, 0.6);

        toz(w, pos.x + Math.cos(a) * r, pos.y + rnd(0, 2), pos.z + Math.sin(a) * r, i % 3 === 0 ? BEYAZ : (i % 2 ? MAVI : CYAN));
    }

    par(w, "crit", pos.x, pos.y + 1, pos.z, 30, 0.5, 0.8, 0.5, 0.6);
    par(w, "smoke", pos.x, pos.y + 1, pos.z, 16, 0.4, 0.7, 0.4, 0.05);
    ses(w, "minecraft:entity.lightning.impact", pos.x, pos.y, pos.z, 0.7, 1.6);
    ses(w, "minecraft:entity.wither.hurt", pos.x, pos.y, pos.z, 0.9, 0.6);
```
