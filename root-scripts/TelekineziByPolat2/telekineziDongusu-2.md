# TelekineziByPolat2.js — telekineziDongusu() (satır 347)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](telekineziDongusu.md)

```javascript
            var yanX = -Math.cos(yawRad);
            var yanZ = -Math.sin(yawRad);
            var elX = eyeX + dirX * 0.7 + yanX * 0.3;
            var elY = eyeY + dirY * 0.7 - 0.35;
            var elZ = eyeZ + dirZ * 0.7 + yanZ * 0.3;

            var mX = hedefX;
            var mY = hedefY + 1.0;
            var mZ = hedefZ;

            if (BENDEN_PARTIKUL)
            {
                elEfekti(world, renkler, elX, elY, elZ);
                isinCiz(world, renkler, elX, elY, elZ, mX, mY, mZ);
            }

            hedefEfekti(world, renkler, mX, mY, mZ, adim);
        }
    }
    catch (e)
    {
        telekineziAyarla(c, uuid, 0);
        hedefiSerbestBirak(hedef, renkler);

        try { oyuncu.send("§c[TELEKINEZI] Kapatildi! (hedef kayboldu)"); } catch (e2) {}

        return;
    }

    c.scheduleScript(TELEKINEZI_ARALIK, function (ctx)
    {
        telekineziDongusu(ctx, oyuncu, hedef, uuid, adim + 1);
    });
}
```
