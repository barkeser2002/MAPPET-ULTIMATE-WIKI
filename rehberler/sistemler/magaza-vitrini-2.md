# Rehber: Mağaza vitrini: ürün listesi, favoriler, talep

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](magaza-vitrini.md) · [sonraki](magaza-vitrini-3.md)

```javascript
function favOku(p)
{
    try { return JSON.parse(String(p.getStates().getString("magaza_fav")) || "[]"); }
    catch (e) { return []; }
}

function favDegistir(p, id)
{
    var f = favOku(p), i = f.indexOf(id);

    if (i >= 0) f.splice(i, 1);
    else f.push(id);

    p.getStates().setString("magaza_fav", JSON.stringify(f));

    return i < 0;          // true: eklendi
}
```

Satıcıya haber verme: oyuncu "haber ver" düğmesine basınca üç şey olur. Talep sunucu genelindeki listeye eklenir, satıcı çevrimiçiyse anında bildirim alır, değilse talep onu bekler.

```javascript
var BEKLEME_SN = 60;

function talepGonder(c, p, urun)
{
    var st = p.getStates(), simdi = Date.now();
    var son = st.getNumber("magaza_talep_son");

    if (simdi - son < BEKLEME_SN * 1000) return "§eBiraz bekle: " + Math.ceil((BEKLEME_SN * 1000 - (simdi - son)) / 1000) + " sn";

    st.setNumber("magaza_talep_son", simdi);

    var sst = c.getServer().getStates();
    var kayit = [];

    try { kayit = JSON.parse(String(sst.getString("magaza_talepler")) || "[]"); } catch (e) {}

    kayit.push({ o: String(p.getName()), u: urun.ad, t: simdi });

    while (kayit.length > 60) kayit.shift();

    sst.setString("magaza_talepler", JSON.stringify(kayit));

    var satici = c.getServer().getPlayer(SATICI);

    if (!satici) return "§eSatıcı çevrimdışı; talebin kaydedildi";

    satici.send("§6§l[Mağaza] §e" + p.getName() + "§f, §b" + urun.ad + "§f ürününü soruyor.");
    satici.playStaticSound("minecraft:entity.player.levelup", 0.6, 1.4);

    return "§a✔ §fSatıcıya haber verildi";
}
```

Satıcı girişte bekleyen talep sayısını görür (`player_login` tetikleyicisi):
