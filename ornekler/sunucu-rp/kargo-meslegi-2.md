# Örnek: Kargo mesleği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](kargo-meslegi.md) · [sonraki](kargo-meslegi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var eski = isOku(p);

    // Süresi dolmuş eski paket (oyuncu yokken dolduysa silinmemiş olur) yeni işi engellemesin
    if (eski && Date.now() <= eski.bitis) { p.send("§cÖnce elindeki paketi teslim et. Vazgeçmek için: §f!kargo-birak"); return; }

    var a = ADRESLER[Math.floor(Math.random() * ADRESLER.length)], yol = uzaklik(p, a);

    var is = {
        ad: a.ad, x: a.x, y: a.y, z: a.z, boyut: p.getDimension(),
        ucret: Math.max(20, Math.round(yol * METRE_UCRETI)),
        bitis: Date.now() + Math.round((yol / HIZ + EK_SURE_SN) * 1000)
    };

    p.getStates().setString("rp_kargo", JSON.stringify(is));
    p.send("§6Paket: §f" + is.ad + " §7(" + is.x + ", " + is.y + ", " + is.z + "), ücret §a" + is.ucret + " TL");
    p.send("§7Vardığında yaz: §f!teslim");
    yolGoster(c, String(p.getName()), is.bitis);
}
```
