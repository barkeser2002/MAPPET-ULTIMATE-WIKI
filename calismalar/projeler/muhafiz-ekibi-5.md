# Proje P3: Muhafız ekibi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](muhafiz-ekibi-4.md) · [sonraki](muhafiz-ekibi-6.md)

## Adım 4: döngü

```javascript
function donguyuBaslat(c, ad, uyeler)
{
    if (mappet.get("ekip.dongu." + ad)) return;

    mappet.set("ekip.dongu." + ad, true);
    c.scheduleScript(ARALIK, function (e) { tur(e, ad, uyeler); });
}

function tur(c, ad, bilinen)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) { kaldir(c, bilinen); mappet.set("ekip.dongu." + ad, false); return; }     // sahibi çıktı

    var e = ekipOku(p), liste = canlilar(c, e.uyeler), onceki = JSON.stringify(e);

    if (liste.length === 0 || Date.now() > e.bitis)
    {
        kaldir(c, e.uyeler);
        p.getStates().reset("ekip");
        mappet.set("ekip.dongu." + ad, false);

        return;
    }

    e.uyeler = [];

    for (var i = 0; i < liste.length; i++) e.uyeler.push(String(liste[i].getUniqueId()));

    var hedef = e.kip === "saldir" ? c.getServer().getEntity(e.hedef) : null;

    if (e.kip === "saldir" && (!hedef || hedef.getHp() <= 0))                         // hedef öldü: izlemeye dön
    {
        e.kip = "izle";
        e.hedef = "";

        for (var k = 0; k < liste.length; k++) uygula(liste[k], ad, "izle", null);
    }

    if (JSON.stringify(e) !== onceki) ekipYaz(p, e);

    var uyeler = e.uyeler;

    c.scheduleScript(ARALIK - 1, function (ev) { tur(ev, ad, uyeler); });             // içeriden bir tick eklenir
}
```

Döngü son bildiği kimlik listesini yanında taşır. Nedeni: oyundan çıkan oyuncunun state'i okunamaz; ekibi kaldırmak için kimlikleri başka bir yerden bilmek gerekir. Kayıt yalnızca değiştiğinde yazılır.
