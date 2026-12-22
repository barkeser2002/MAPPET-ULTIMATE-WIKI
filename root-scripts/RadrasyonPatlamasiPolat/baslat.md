# RadrasyonPatlamasiPolat.js — baslat() (satır 291)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  PATLAMA
// ---------------------------------------------------
function baslat(c, oyuncu, r)
{
    var p = oyuncu.getPosition();
    var cx = Math.floor(p.x);
    var cy = Math.floor(p.y);
    var cz = Math.floor(p.z);

    c.setValue("ad", String(oyuncu.getName()));
    c.setValue("r", r);
    c.setValue("cx", cx);
    c.setValue("cy", cy);
    c.setValue("cz", cz);
    c.setValue("t", 0);
    c.setValue("faz", "yik");        // yik -> bekle -> yap -> bitti
    c.setValue("idx", 0);
    c.setValue("xs", []);
    c.setValue("ys", []);
    c.setValue("zs", []);
    c.setValue("ids", []);
    c.setValue("metalar", []);
    c.setValue("ls", []);

    // MUAF oyuncular patlamadan ÖNCE korumayı alır (çukura düşerse bile hasar yemez)
    muafKoru(c);

    // Gür TNT patlama sesi (hacim > 1 olunca çok uzaktan duyulur)
    try
    {
        var ses = "playsound minecraft:entity.generic.explode master @a[x=" + cx + ",y=" + cy + ",z=" + cz + ",r=" + (r + 120) + muafSecici() + "] " + cx + " " + cy + " " + cz + " " + SES_HACIM + " 0.7";

        c.executeCommand(ses);
        c.executeCommand(ses.replace(" 0.7", " 1.0"));
    }
    catch (e2) {}

    bolgeBildir(c, cx, cy, cz, r);

    // HASAR: script çalıştığı AN, alandaki herkese BİR KEZ (MUAF olanlar hariç)
    anlikHasar(c, r, cx, cy, cz);

    oyuncu.send("§a§lZehirli patlama! §7Yarıçap: §f" + r + " §7blok, hasar: §f" + hasarHesapla(r) + " §7(anında" + (HASAR_ARALIK_SN > 0 ? ", her " + HASAR_ARALIK_SN + " sn'de tekrar" : ", tek seferde") + ")§7, süre: §f" + SURE_SN + " sn");

    c.scheduleScript("dongu", ADIM_TICK);
}
```
