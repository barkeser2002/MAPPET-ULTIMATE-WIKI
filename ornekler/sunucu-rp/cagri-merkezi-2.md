# Örnek: Çağrı merkezi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](cagri-merkezi.md) · [sonraki](cagri-merkezi-3.md)

## Kod (devam)

```javascript
function cagrilar()
{
    var ham = mappet.get("cagri.liste"), simdi = Date.now();
    var liste = ham ? JSON.parse(String(ham)) : [];

    return liste.filter(function (x) { return simdi - x.an < OMUR_MS; });
}

function gorevliler(c, meslek)
{
    var hepsi = c.getServer().getAllPlayers(), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var st = hepsi.get(i).getStates();

        if (String(st.getString("rp_meslek")) === meslek && st.getNumber("rp_mesai") === 1) sonuc.push(hepsi.get(i));
    }

    return sonuc;
}

function cagir(c, p, hat, mesaj)
{
    var st = p.getStates(), kalan = st.getNumber("rp_cagri_an") + BEKLEME_MS - Date.now();
    var ekip = gorevliler(c, hat.meslek), pos = p.getPosition();

    if (kalan > 0) { p.send("§cYeni çağrı için " + Math.ceil(kalan / 1000) + " saniye bekle."); return; }
    if (ekip.length === 0) { p.send("§7Şu an görevde kimse yok."); return; }

    var no = Number(mappet.get("cagri.sayac") || 0) + 1, liste = cagrilar();

    liste.push({ no: no, arayan: String(p.getName()), meslek: hat.meslek, an: Date.now() });
    mappet.set("cagri.sayac", no);
    mappet.set("cagri.liste", JSON.stringify(liste));
    st.setNumber("rp_cagri_an", Date.now());

    var yer = Math.floor(pos.x) + ", " + Math.floor(pos.y) + ", " + Math.floor(pos.z);

    ekip.forEach(function (g)
    {
        g.send(hat.ad + " §7#" + no + " §f" + p.getName() + ": " + (mesaj || "yardım istiyor").substring(0, 100));
        g.send("§7Konum: §f" + yer + " §7Üstlenmek için: §f!cevap " + no);
        g.playStaticSound("minecraft:block.note.pling", 1, 1.4);
    });

    p.send("§aÇağrın " + ekip.length + " görevliye iletildi.");
}
```
