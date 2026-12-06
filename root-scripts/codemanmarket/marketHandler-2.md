# codemanmarket.js — marketHandler() (satır 310)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](marketHandler.md)

```javascript
            mesaj(p, pre + "§fSatin alindi: §d" + s.ad + " §7(§a-" + s.fiyat + " Zmr§7, Stok: §d" + s.stok + "§7)");
            try { var pos = p.getPosition(); p.playSound("minecraft:entity.experience_orb.pickup", pos.x, pos.y, pos.z, 0.7, 1.2); } catch (eS) {}
        }
    }
    guncelle(c, uc, p, veri);
}
```
