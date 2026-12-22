# lokipaket.js — paketiBaslat() (satır 1210)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](paketiBaslat-2.md)

```javascript
function paketiBaslat(c, p, test)
{
    var st = p.getStates();

    // Onceki bir oturum coktuyse ondan kalan orijinal morph'a don
    var kalan = String(st.getString(K_ORIJ));

    if (kalan === "null" || kalan === "undefined") kalan = "";

    if (kalan !== "") morphUygula(p, kalan);

    var metin = morphMetni(p);
    var yedek = false;

    if (metin === null)
    {
        if (YEDEK_MORPH !== "")
        {
            metin = YEDEK_MORPH;
            yedek = true;
        }
        else
        {
            bildir(p, "§c[Loki] Once bir karaktere donusmelisin (morph), ya da morph okunamadi.");

            return;
        }
    }

    var d = yeniDurum(test);

    d.metin = metin;
    d.baz = tabanHazirla(metin);
    d.animasyon = animasyonYakala(metin);   // karakterin ekli animasyonunu KAYDET
    d.tabanImza = imza(metin);

    st.setString(K_ORIJ, yedek ? "" : metin);
    st.setString(K_ANIM, d.animasyon);
    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());

    var bulunan = {};

    for (var i = 0; i < d.baz.limbler.length; i++) bulunan[d.baz.limbler[i].ad] = true;

    if (!bulunan.body && !bulunan.anchor && !bulunan.right_arm)
    {
        bildir(p, "§e[Loki] Bu karakterin uzuv adlari taninmadi; animasyonlar gorunmeyebilir. (Blockbuster alex/steve modeli onerilir.)");
    }

    var im = /Interp:(\d+)/.exec(d.animasyon);
    var fm = /Fn:"([^"]*)"/.exec(d.animasyon);
    var animYazi = d.animasyon === "" ? "karakterde ekli animasyon yok" : ("Interp:" + (im ? im[1] : "?") + (fm ? " Fn:" + fm[1] : ""));
```
