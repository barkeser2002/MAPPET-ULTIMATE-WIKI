# uzaytasi.js — yapKuyu() (satır 986)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ÇEKİM KUYUSU + UZAY KAFESİ
// =====================================================================
function yapKuyu(c, p)
{
    var r = Math.max(3, Math.min(15, ayarSayi(p, "uz_kuyu_r", 7)));
    var sn = Math.max(3, Math.min(30, ayarSayi(p, "uz_kuyu_sn", 8)));
    var guc = Math.max(1, Math.min(10, ayarSayi(p, "uz_kuyu_guc", 5)));
    var b = bakisBlok(p, 40);
    var DA = Java.type("double[]");
    var d = new DA(9);
    var id = yeniId();
    var D = depo();

    d[0] = id; d[1] = Number(p.getDimension()); d[2] = b.x; d[3] = b.y + 1.2; d[4] = b.z; d[5] = r; d[6] = simdi() + sn * 1000; d[7] = guc; d[8] = 0;
    D.get("ku").put(String(id), d);
    D.get("kuo").put(String(id), String(p.getName()));
    donguBaslat(c);

    var w = p.getWorld();

    sahneEfekti(c, w, p, b.x, b.y, b.z, 1.5);
    sesCal(w, p, "minecraft:entity.endermen.stare", b.x, b.y, b.z, 1.0, 0.5);

    return { ok: true, mesaj: "Çekim kuyusu açıldı (" + sn + " sn, yarıçap " + r + ")" };
}
```
