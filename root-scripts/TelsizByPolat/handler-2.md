# TelsizByPolat.js — handler() (satır 602)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
            if (grupUyesiMi(c, gid, p.getName()))
            {
                grupSohbetAc(c, p, gid);
            }
            else
            {
                p.send("§c[Grup] Bu grubun üyesi değilsin.");
                anaEkranAc(c, p);
            }
        }
        else if (son === "yonet")       { yonetAc(c, p); }
        else if (son === "geri_grup")
        {
            var g1 = String(p.getStates().getString("wp_karsi"));

            if (grupUyesiMi(c, g1, p.getName())) { grupSohbetAc(c, p, g1); } else { anaEkranAc(c, p); }
        }
        else if (son === "uye_ekle")    { uyeEkle(c, p, ctx); }
        else if (son.indexOf("at_") === 0) { uyeAt(c, p, son.substring(3)); }
    }
    catch (e)
    {
        mappet.getLogger().error("numara_mesaj handler hata (" + son + "): " + e);
        p.send("§c[Mesaj] Bir hata oluştu (sunucu loguna bakın).");
    }
}
```
