# Örnek: Bekleme çubukları

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](bekleme-cubuklari-2.md)

## Kod (devam)

```javascript
function goster(c, ad)
{
    var p = c.getServer().getPlayer(ad), anahtar = "bekleme.dongu." + ad;

    if (!p) { mappet.set(anahtar, null); return; }

    var s = oku(ad), simdi = Date.now(), parcalar = [], bekleyen = false;

    for (var i = 0; i < SIRA.length; i++)
    {
        var y = YETENEK[SIRA[i]], kalan = (s[SIRA[i]] || 0) - simdi;

        if (kalan > 0) bekleyen = true;

        parcalar.push(cubuk(y, kalan));
    }

    p.sendActionBar(parcalar.join("  "));

    if (!bekleyen) { mappet.set(anahtar, null); return; }    // hepsi hazır: döngü biter, yazı kendiliğinden söner

    mappet.set(anahtar, true);
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { goster(x, ad); });
}

function cubuk(y, kalan)
{
    if (kalan <= 0) return y.renk + "§l" + y.ad + " §fHAZIR";

    var dolu = Math.floor((1 - kalan / (y.sure * 1000)) * DILIM);

    return "§7" + y.ad + " " + y.renk + new Array(dolu + 1).join("|") + "§8" + new Array(DILIM - dolu + 1).join("|")
        + " §f" + (kalan / 1000).toFixed(1);
}
```

## Geliştirme fikirleri

- Yeteneğe mana bedeli eklemek.
- Kendi güç scriptini `yap` içinden çağırmak.

## İlgili sayfalar

- [Rehber: bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md)
- [Rehber: iksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Güç ve efekt örnekleri](../guc-efekt/index.md)
