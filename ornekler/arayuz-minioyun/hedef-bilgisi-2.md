# Örnek: Hedef bilgisi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](hedef-bilgisi.md) · [sonraki](hedef-bilgisi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), anahtar = "hedefbilgi." + ad;

    if (mappet.get(anahtar)) { mappet.set(anahtar, null); p.sendActionBar(""); p.send("§7Hedef bilgisi kapandı."); return; }

    var jeton = String(Math.random());

    mappet.set(anahtar, jeton);              // geçici bellek: sunucu kapanınca kendiliğinden kapalı başlar
    p.send("§aHedef bilgisi açık. Bir varlığa bak.");
    dongu(c, ad, jeton, "", 0);
}

function dongu(c, ad, jeton, sonYazi, kalan)
{
    var p = c.getServer().getPlayer(ad);

    if (String(mappet.get("hedefbilgi." + ad)) !== jeton) return;
    if (!p) { mappet.set("hedefbilgi." + ad, null); return; }        // oyundan çıktı: kapalı say

    var iz = p.rayTrace(MENZIL);
    var v = iz && iz.isEntity() ? iz.getEntity() : null;

    if (v && v.isLivingBase()) { sonYazi = bilgi(v); kalan = BEKLET; }
    else kalan--;

    if (kalan > 0) p.sendActionBar(sonYazi);
    else if (kalan === 0) p.sendActionBar("");               // bir kez temizle, sonra hiçbir şey yollama

    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton, sonYazi, Math.max(kalan, -1)); });
}
```
