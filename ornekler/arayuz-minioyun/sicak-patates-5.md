# Örnek: Sıcak patates

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](sicak-patates-4.md) · [sonraki](sicak-patates-6.md)

## Kod (devam)

```javascript
function cubuk(o, s, simdi)
{
    var bende = String(o.getName()) === s.tutan;

    if (s.tutan === "") o.sendActionBar("§7Yeni patates geliyor...  §f" + s.oyuncu.length + " oyuncu");
    else o.sendActionBar(bende ? "§c§lPATATES SENDE! §fBirine vur" : "§7Patates: §f" + s.tutan);

    // Fitil sesi yalnızca tutana gider ve süreyi ele vermez
    if (bende) o.playStaticSound("minecraft:block.note.hat", 0.8, Math.floor(simdi / 250) % 2 === 0 ? 1 : 1.4);
}

// Patatesi verir: parıltı ve hız yeni sahibine geçer
function ver(c, s, ad)
{
    var eski = s.tutan === "" ? null : c.getServer().getPlayer(s.tutan), yeni = c.getServer().getPlayer(ad);

    if (eski) etkiSil(eski);

    s.tutan = ad;
    s.alis = Date.now();
    yeni.applyPotion(mappet.getPotion("glowing"), 20 * 60, 0, false);
    yeni.applyPotion(mappet.getPotion("speed"), 20 * 60, 1, false);
    baslik(yeni, "§c§lPATATES SENDE", "§7Çabuk birine ver!", 20);
    yeni.playStaticSound("minecraft:block.fire.extinguish", 0.7, 1.4);
}

function etkiSil(o)
{
    o.removePotion(mappet.getPotion("glowing"));
    o.removePotion(mappet.getPotion("speed"));
}

/* ---- Tetikleyiciler ---- */

function vurus(c) { gecir(c, c.getObject(), c.getSubject(), true); }         // subject vurulan, object vuran

function sagTik(c) { gecir(c, c.getSubject(), c.getObject(), false); }       // subject tıklayan, object tıklanan
```
