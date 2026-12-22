# DwayneItem.js — esyayiYereBirak() (satır 446)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
function esyayiYereBirak(c, p, konum, snbt)
{
    // Ayni esya kisa sure once dusurulduyse tekrar dusurme (cift esyayi engeller)
    try
    {
        var st = c.getServer().getStates();
        var onceki = durum(st, "envanter_dusme");
        var sep = onceki.indexOf("|");

        if (sep > 0 && onceki.substring(0, sep) === snbt && Date.now() - Number(onceki.substring(sep + 1)) < CIFT_ENGEL_MS) return;

        st.setString("envanter_dusme", snbt + "|" + Date.now());
    }
    catch (e0) {}

    try
    {
        var x = konum.x.toFixed(2), y = (konum.y + 0.5).toFixed(2), z = konum.z.toFixed(2);
        var komut = "/summon minecraft:item " + x + " " + y + " " + z + " {Item:" + snbt + "}";

        var sonuc = c.executeCommand(komut);

        if (DEBUG) bilgi(p, "§7[Envanter-debug] Yere bırakma komutu çalıştı: " + sonuc);
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc esya yere birakilamadi: " + err);
        if (DEBUG) bilgi(p, "§c[Envanter-debug] Yere bırakma HATASI: " + err);
    }
}
```
