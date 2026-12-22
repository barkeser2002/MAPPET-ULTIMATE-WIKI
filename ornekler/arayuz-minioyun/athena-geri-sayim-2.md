# Örnek: Athena geri sayım

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-geri-sayim.md) · [sonraki](athena-geri-sayim-3.md)

## Kod

```javascript
// ETKİNLİK GERİ SAYIMI - Herkese aynı anda sayar: Athena varsa tuval, yoksa başlık gösterir.
// Kurulum: main -> yetkilinin tuşu ya da "/mp script exec @s ad", iptal -> ikinci tuş.
// Athena bölümü Mappet 1.3.18+ ve athena-ui 1.6.0+ ister; öteki oyuncular başlık görür.

var SANIYE = 10;
var BASLIK = "Etkinlik başlıyor";
var YETKILILER = ["yetkili1"];               // küçük harfle
var EKRAN = "gerisayim";

function bitince(c)                          // sayım sıfıra inince çalışır
{
    c.send("§a§lBAŞLADI! §fHerkese bol şans.");
}

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function main(c)
{
    if (!yetkiliMi(c.getSubject())) return;

    var jeton = String(Math.random());

    mappet.set("gerisayim.jeton", jeton);    // yeni sayım eskisini durdurur
    herkes(c, function (p) { if (p.hasAthenaUI()) ac(p); });
    say(c, SANIYE, jeton);
}

function iptal(c)
{
    if (!yetkiliMi(c.getSubject())) return;

    mappet.set("gerisayim.jeton", "");
    herkes(c, kapat);
    c.send("§cGeri sayım iptal edildi.");
}

function herkes(c, is)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        // Bir oyuncudaki hata ötekilerin ekranını kilitlemesin
        try { is(liste.get(i)); } catch (e) { mappet.getLogger().error("geri sayim: " + e); }
    }
}
```
