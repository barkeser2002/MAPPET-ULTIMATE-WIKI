# athenastore.js — talepGonder() (satır 938)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function talepGonder(c, p, urun)
{
    var st = p.getStates();
    var simdiMs = simdi();
    var bekle = TALEP_BEKLEME_SN * 1000;
    var son = Number(st.getNumber(ST_TALEP));

    if (simdiMs - son < bekle) return S + "eBiraz bekle: " + Math.ceil((bekle - (simdiMs - son)) / 1000) + " sn";

    st.setNumber(ST_TALEP, simdiMs);

    var sst = sunucuState(c);
    var kayit = jsonOku(sst, K_TALEP, []);

    kayit.push({ o: String(p.getName()), u: urun.ad, t: simdiMs });

    while (kayit.length > 60) kayit.shift();

    jsonYaz(sst, K_TALEP, kayit);

    var satici = oyuncuBul(c, SATICI);

    logla(p.getName() + " -> " + urun.ad + " fiyat sordu");

    if (satici !== null)
    {
        try
        {
            satici.send(S + "8" + S + "m                                        ");
            satici.send(S + "6" + S + "l[ATHENA STORE] " + S + "e" + p.getName() + S + "f, " + S + "b" + urun.ad + S + "f ürününün fiyatını soruyor.");
            satici.send(S + "8" + S + "m                                        ");
            satici.sendActionBar(S + "6★ " + S + "e" + p.getName() + S + "f → " + S + "b" + urun.ad);

            var sp = satici.getPosition();

            satici.playSound("minecraft:entity.player.levelup", Number(sp.x), Number(sp.y), Number(sp.z), 0.6, 1.4);
        }
        catch (err) {}

        return S + "a✔ " + S + "fSatıcıya haber verildi";
    }

    return S + "e" + SATICI + " çevrimdışı; talebin kaydedildi";
}
```
