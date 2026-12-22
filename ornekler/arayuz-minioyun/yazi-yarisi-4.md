# Örnek: Yazı yarışı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](yazi-yarisi-3.md)

## Kod (devam)

```javascript
// Herkesin en iyi hızı sunucu durumunda tek JSON olarak durur
function tablo(c)
{
    var ham = String(c.getServer().getStates().getString("yazi_rekor") || "");

    return ham === "" ? {} : JSON.parse(ham);
}

function rekorYaz(c, ad, hiz)
{
    var t = tablo(c);

    if (t[ad] && t[ad] >= hiz) return;

    t[ad] = hiz;
    c.getServer().getStates().setString("yazi_rekor", JSON.stringify(t));
}

function enIyiler(c)
{
    var t = tablo(c), s = [];

    for (var ad in t) s.push([ad, t[ad]]);

    s.sort(function (a, b) { return b[1] - a[1]; });
    c.getSubject().send("§eEn hızlı yazanlar");

    for (var i = 0; i < Math.min(5, s.length); i++) c.getSubject().send("§7" + (i + 1) + ". §f" + s[i][0] + " §a" + s[i][1] + " kelime/dk");
}
```

## Geliştirme fikirleri

- Cümleleri zorluk düzeyine ayırmak.
- İki oyuncuyu aynı cümlede yarıştırmak: [iki kişilik XOX](iki-kisilik-xox.md) düzeniyle.

## İlgili sayfalar

- [Rehber: bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- [Rehber: rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
- [Rehber: açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
