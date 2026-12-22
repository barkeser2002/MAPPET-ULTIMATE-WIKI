# TelekineziByPolat.js — telekineziDongusu() (satır 437)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](telekineziDongusu.md)

```javascript
            // Oyuncunun yan yonu (isin dalgasi icin) ve "el" noktasi (goz + biraz one/asagi/saga)
            var yanX = -Math.cos(yawRad);
            var yanZ = -Math.sin(yawRad);
            var elX = eyeX + dirX * 0.7 + yanX * 0.3;
            var elY = eyeY + dirY * 0.7 - 0.35;
            var elZ = eyeZ + dirZ * 0.7 + yanZ * 0.3;

            // Hedefin govde merkezi (bakis isininin ucu)
            var mX = hedefX;
            var mY = hedefY + 1.0;
            var mZ = hedefZ;

            if (BENDEN_PARTIKUL)
            {
                elEfekti(world, elX, elY, elZ, adim);
                isinCiz(world, elX, elY, elZ, mX, mY, mZ, adim, yanX, yanZ);
            }
            hedefEfekti(world, mX, mY, mZ, adim);
        }
    }
    catch (e)
    {
        // Hedef artik gecersizse (cikis yapti vb.) telekinezi kendini kapatir
        telekineziAyarla(c, uuid, 0);
        hedefiSerbestBirak(hedef);

        try
        {
            oyuncu.send("§c[TELEKINEZI] Kapatildi! (hedef kayboldu)");
        }
        catch (e2)
        {
        }

        return;
    }

    c.scheduleScript(TELEKINEZI_ARALIK, function (ctx)
    {
        telekineziDongusu(ctx, oyuncu, hedef, uuid, adim + 1);
    });
}
```
