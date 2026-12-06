# Rehber: Ordu yönetimi: birliği kaydetme ve emir verme

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ordu-yonetimi.md) · [sonraki](ordu-yonetimi-3.md)

```javascript
function tur(event, ad)
{
    var server = event.getServer();
    var sahip = server.getPlayer(ad);

    if (!sahip) { mappet.set("birlik_dongu." + ad, false); return; }

    var veri = birlikOku(sahip);
    var onceki = JSON.stringify(veri);
    var kalan = [];

    for (var i = 0; i < veri.units.length; i++)
    {
        var npc = server.getEntity(veri.units[i].id);

        if (!npc || npc.getHp() <= 0) continue;         // öldü ya da kayboldu: listeden düş

        kalan.push(veri.units[i]);
        emirUygula(server, sahip, npc, veri, kalan.length - 1);
    }

    veri.units = kalan;

    if (JSON.stringify(veri) !== onceki) birlikYaz(sahip, veri);

    if (kalan.length === 0) { mappet.set("birlik_dongu." + ad, false); return; }

    event.scheduleScript(5, function (e) { tur(e, ad); });
}
```

Kayıt yalnızca değiştiyse yazılır (`JSON.stringify` karşılaştırması); her turda state'e yazmak gereksiz yük olur.

Döngünün tek olması `mappet.set("birlik_dongu." + ad, true)` bayrağıyla sağlanır: bayrak doluysa yeni döngü başlatılmaz. Bayrak [geçici bellekte](../veri-saklama/gecici-bellek.md) durduğu için sunucu yeniden başlayınca kendiliğinden silinir ve oyuncunun ilk kullanımında döngü yeniden kurulur; askerler dünyada, kayıt state'te durmaya devam eder.

Emir uygulama:
