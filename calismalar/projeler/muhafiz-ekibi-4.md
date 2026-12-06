# Proje P3: Muhafız ekibi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](muhafiz-ekibi-3.md) · [sonraki](muhafiz-ekibi-5.md)

## Adım 3: emirler

```javascript
function emir(c, p, kip)
{
    var e = ekipOku(p), liste = canlilar(c, e.uyeler), hedef = null;

    if (liste.length === 0) { p.sendActionBar("§7Ekibin yok."); return; }

    if (kip === "saldir")
    {
        var isin = p.rayTrace(24);

        hedef = (isin && isin.isEntity()) ? isin.getEntity() : null;

        if (!hedef || !hedef.isLivingBase() || hedef.isSame(p) || e.uyeler.indexOf(String(hedef.getUniqueId())) >= 0)
        {
            p.sendActionBar("§7Saldırılacak bir hedefe bak.");

            return;
        }
    }

    e.kip = kip;
    e.hedef = hedef ? String(hedef.getUniqueId()) : "";
    ekipYaz(p, e);

    for (var i = 0; i < liste.length; i++) uygula(liste[i], String(p.getName()), kip, hedef);

    p.sendActionBar("§aEmir: §f" + kip);
}

function uygula(npc, ad, kip, hedef)
{
    npc.setTarget(kip === "saldir" ? hedef : null);
    npc.follow(kip === "izle" ? ad : "");
}
```

Üç kipin tamamı iki çağrıya iner: hedef var mı, izliyor mu. Hedef olarak kendini ya da kendi muhafızını göstermek reddedilir.
