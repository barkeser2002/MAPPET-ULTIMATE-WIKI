# KaranlikKollar.js — kare() (satır 840)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](kare.md) · [sonraki](kare-3.md)

```javascript
                    w.hx = hp2.x;
                    w.hy = hp2.y + 1.0;
                    w.hz = hp2.z;
                }
            }
        }
        catch (err) {}

        // Çarpma anı: siyah patlama + ses + savurma başlar
        if (w.yas === SAVURMA_BEKLE && !w.basladi)
        {
            w.basladi = true;
            karaPatlama(world, w.hx, w.hy, w.hz);
            sesCal(world, "entity.player.attack.knockback", w.hx, w.hy, w.hz, 1.0, 0.7);
            sesCal(world, "entity.generic.explode", w.hx, w.hy, w.hz, 0.4, 1.6);

            if (w.canli)
            {
                var yeniSavur = { uuid: w.uuid, dx: w.dx, dz: w.dz, adim: 0, baseY: w.hy - 1.0, hasar: false };

                durum.uctayor[w.uuid] = true;

                // "bas" modunda hasar fırlatma başlarken verilir
                if (HASAR_ANI === "bas")
                {
                    yeniSavur.hasar = true;
                    hasarUygula(c, p, w.uuid, durum);
                }

                durum.savur.push(yeniSavur);
            }
        }

        if (w.yas < VURUS_UZAMA + VURUS_TUTMA + VURUS_GERI)
        {
            kalanVurus.push(w);
            vurusYuzu[String(w.s)] = w;
        }

        w.yas++;
    }

    durum.vurus = kalanVurus;

    // 3) Savurmaları bir adım ilerlet (biten savurmada kilit + ek hasar)
    var kalanSavur = [];

    for (var q = 0; q < durum.savur.length; q++)
    {
        var s = durum.savur[q];
        var devam = false;

        try { devam = savurAdim(c, s); } catch (err2) { mappet.getLogger().error("kara_kollar savurma hatasi: " + err2); }
```
