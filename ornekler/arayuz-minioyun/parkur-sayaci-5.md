# Örnek: Parkur sayacı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](parkur-sayaci-4.md) · [sonraki](parkur-sayaci-6.md)

## Kod (devam)

```javascript
// En iyi koşunun aynı noktadaki süresine göre fark: yeşil öndesin, kırmızı geridesin
function fark(p, no, gecen)
{
    var ham = String(p.getStates().getString("parkur_ara") || "");

    if (ham === "") return "";

    var eniyi = JSON.parse(ham)[no];

    if (eniyi === undefined) return "";

    return (gecen <= eniyi ? "  §a-" : "  §c+") + sureYaz(Math.abs(gecen - eniyi));
}

function bitir(c, p, ad, s, sure)
{
    var st = p.getStates(), eniyi = st.getNumber("parkur_eniyi"), rekor = eniyi === 0 || sure < eniyi;

    yaz(ad, null);

    if (rekor)
    {
        st.setNumber("parkur_eniyi", sure);
        st.setString("parkur_ara", JSON.stringify(s.ara));

        var t = tablo(c);

        t[ad] = sure;
        c.getServer().getStates().setString("parkur_tablo", JSON.stringify(t));
    }

    p.sendTitleDurations(5, 50, 10);
    p.sendTitle("§a§l" + sureYaz(sure));
    p.sendSubtitle(rekor ? "§eYeni en iyi süren!" : "§7En iyin: " + sureYaz(eniyi));
    p.sendActionBar("");
    p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
}

function birak(c)
{
    var p = c.getSubject(), ad = String(p.getName());

    if (!oku(ad)) return;

    yaz(ad, null);
    p.sendActionBar("");
    p.send("§7Koşuyu bıraktın.");
}

/* ---- Sıralama ve kurulum yardımcısı ---- */

function tablo(c)
{
    var ham = String(c.getServer().getStates().getString("parkur_tablo") || "");

    return ham === "" ? {} : JSON.parse(ham);
}
```
