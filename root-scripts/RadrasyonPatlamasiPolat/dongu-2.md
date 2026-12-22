# RadrasyonPatlamasiPolat.js — dongu() (satır 378)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](dongu.md) · [sonraki](dongu-3.md)

```javascript
                if (d2 > r * r * 0.7)
                {
                    if (rv < 0.4) { derin = DERINLIK - 3; yuksek = Math.ceil(YUKSEK_UST * 0.4); }
                    else if (rv < 0.8) { derin = DERINLIK - 2; yuksek = Math.ceil(YUKSEK_UST * 0.7); }
                }
                else if (rv < 0.25)
                {
                    derin = DERINLIK - 1;
                }

                if (derin < 1) derin = 1;

                // k < 0: zeminin üstü, k >= 0: zeminin altı
                for (var k = -yuksek; k < derin; k++)
                {
                    var by = cy - 1 - k; // cy-1 = ayağının altındaki zemin, daha küçük k = daha yukarı

                    if (by < 1 || by > 255) continue;

                    var b = w.getBlock(h.x, by, h.z);

                    if (b.isAir()) continue;

                    var id = String(b.getBlockId());

                    if (korunuyorMu(id)) continue;

                    xs.push(h.x);
                    ys.push(by);
                    zs.push(h.z);
                    ids.push(id);
                    metalar.push(Number(b.getMeta()));
                    katmanlar.push(k);

                    w.setBlock(hava, h.x, by, h.z);
                }
            }

            c.setValue("idx", idx);

            if (idx >= toplam) c.setValue("faz", "bekle");
        }

        // ---- 2) Etki: parçacık, zehir, (isteğe bağlı tekrar eden hasar) ----
        if (t <= SURE_SN * 20)
        {
            etki(c, w, t, r, cx, cy, cz);
        }

        t += ADIM_TICK;
        c.setValue("t", t);

        faz = String(c.getValue("faz"));
```
