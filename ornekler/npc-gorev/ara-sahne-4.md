# Örnek: Ara sahne

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](ara-sahne-3.md) · [sonraki](ara-sahne-5.md)

## Kod (devamı)

```javascript
function uygula(c, p, s, a)
{
    if (a.kamera)
    {
        p.setPosition(a.kamera.x, a.kamera.y, a.kamera.z);
        p.lockPosition(a.kamera.x, a.kamera.y, a.kamera.z);
        p.lockRotation(a.kamera.yaw, a.kamera.pitch, a.kamera.yaw);
    }

    if (a.baslik) { p.sendTitle(a.baslik); p.sendSubtitle(a.alt || ""); }
    if (a.soz) { s.soz = a.soz; s.sozBitis = s.t + a.sure; p.sendActionBar(a.soz); }
    if (a.ses) p.playStaticSound(a.ses, 1, 1);

    if (a.efekt)
    {
        c.getWorld().spawnParticles(p, mappet.getParticleType(a.efekt.tur), true, a.efekt.x, a.efekt.y, a.efekt.z, a.efekt.adet, 0.4, 0.8, 0.4, 0.02);
    }

    var npc = aktorBul(c, s, a.yuru ? a.yuru.kim : a.kaldir);

    if (npc && a.yuru) npc.moveTo("linear", a.yuru.sure, a.yuru.x, a.yuru.y, a.yuru.z, false);
    if (npc && a.kaldir) npc.remove();
}

function aktorBul(c, s, ad)
{
    return ad && s.aktor[ad] ? c.getServer().getEntity(s.aktor[ad]) : null;
}

function kapat(c, ad, s)
{
    for (var kim in s.aktor)
    {
        var npc = aktorBul(c, s, kim);

        if (npc) npc.remove();
    }

    mappet.set("sahne." + ad, "");
}

function geriAl(p)
{
    var ham = String(p.getStates().getString("sahne.geri"));

    if (!ham) return;

    var g = JSON.parse(ham);

    p.unlockPosition();
    p.unlockRotation();
    p.setPosition(g.x, g.y, g.z);
    p.setRotations(g.pitch, g.yaw, g.yaw);
    p.setGameMode(g.mod);
    p.getStates().reset("sahne.geri");
}

// Sahne sırasında oyundan çıkan (ya da sunucu kapanan) oyuncu izleyici modunda kilitli kalmasın
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    mappet.set("sahne." + p.getName(), "");
    geriAl(p);
}
```
