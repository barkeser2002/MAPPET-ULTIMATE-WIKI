# test.js — haberEkle() (satır 4299)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](haberEkle.md)

```javascript
            while (it.hasNext()) {
                var pl = it.next();
                try { if (bildirimAcik(pl)) pl.send("§b[Haber] §f" + hb.baslik); } catch (e1) {}
                try { toast(pl, "Yeni haber: " + hb.baslik); } catch (e2) {}
            }
        } catch (e3) {}

        return hb.id;
    } catch (e) {
        return "";
    }
}
```
