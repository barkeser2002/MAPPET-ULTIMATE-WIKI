# Proje P4: Seviye sistemi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](seviye-sistemi.md) · [sonraki](seviye-sistemi-3.md)

Seviye 1'den 2'ye 100, 2'den 3'e 150 XP gerekir. Formülü değiştirmek tek satırdır ve kayıtlı profilleri bozmaz, çünkü profil toplam XP'yi değil o seviyedeki XP'yi tutar.

## Adım 2: XP verme ve seviye atlama

```javascript
function xpVer(c, p, miktar)
{
    var pr = profilOku(p), atlanan = 0;

    if (pr.seviye >= EN_COK_SEVIYE) return 0;

    pr.xp += miktar;

    while (pr.seviye < EN_COK_SEVIYE && pr.xp >= gerekli(pr.seviye))
    {
        pr.xp -= gerekli(pr.seviye);
        pr.seviye += 1;
        atlanan += 1;
        odulVer(p, pr.seviye);
    }

    if (pr.seviye >= EN_COK_SEVIYE) pr.xp = 0;

    profilYaz(p, pr);

    if (atlanan > 0)
    {
        p.sendTitle("§6Seviye " + pr.seviye);
        p.playStaticSound("minecraft:entity.player.levelup", 1, 1);
        tabloGuncelle(c, String(p.getName()), pr.seviye);
    }
    else p.sendActionBar("§a+" + miktar + " XP §7(" + pr.xp + " / " + gerekli(pr.seviye) + ")");

    return atlanan;
}

function odulVer(p, seviye)
{
    var o = ODUL[seviye];

    if (!o) return;

    p.giveItem(mappet.createItem(o[0], o[1]));
    p.send("§6Seviye " + seviye + " ödülü: §f" + o[1] + " adet " + o[0]);
}
```

Seviye atlama `if` değil `while`: tek seferde verilen büyük XP birden çok seviye atlatabilir ve aradaki her seviyenin ödülü verilmelidir. Profil, ödüller dağıtıldıktan sonra tek seferde yazılır.
