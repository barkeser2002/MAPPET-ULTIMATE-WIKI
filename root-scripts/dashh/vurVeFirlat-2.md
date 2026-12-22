# dashh.js — vurVeFirlat() (satır 95)

[← dashh.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](vurVeFirlat.md) · [sonraki](vurVeFirlat-3.md)

```javascript
        // Kendini vurmasin diye kontrol - once gercek API metodu (isSame),
        // olmazsa obje referansi, o da olmazsa UUID/isim karsilastirmasi
        var kendisiMi = false;
        try { if (hedef.isSame(oyuncu)) kendisiMi = true; } catch (eA0) {}
        if (!kendisiMi) { try { if (hedef === oyuncu) kendisiMi = true; } catch (eA1) {} }
        if (!kendisiMi) { try { if (hedef.getUniqueId().toString() === oyuncu.getUniqueId().toString()) kendisiMi = true; } catch (eA2) {} }
        if (!kendisiMi) { try { if (hedef.getName() === oyuncu.getName()) kendisiMi = true; } catch (eA3) {} }
        if (kendisiMi) continue;

        var hpos = null;
        try { hpos = hedef.getPosition(); } catch (eC) {}
        if (hpos === null) continue;

        var dx = hpos.x - pos.x;
        var dz = hpos.z - pos.z;
        var mesafe = Math.sqrt(dx * dx + dz * dz);
        if (mesafe < 0.001) { dx = 1; dz = 0; mesafe = 1; }

        var nx = dx / mesafe;
        var nz = dz / mesafe;

        // --- HASAR (birkac olasi metod sirayla denenir) ---
        try { hedef.damage(HUCUM.HASAR); }
        catch (eD) {
            try { hedef.attackEntityFrom(oyuncu, HUCUM.HASAR); }
            catch (eE) {
                try { hedef.hurt(HUCUM.HASAR); }
                catch (eF) {
                    try {
                        var suankiCan = hedef.getHealth();
                        hedef.setHealth(suankiCan - HUCUM.HASAR);
                    } catch (eG) {}
                }
            }
        }

        // --- FIRLATMA (oyuncudan uzaga + yukari) ---
        try {
            hedef.setMotion(nx * HUCUM.FIRLATMA_YATAY, HUCUM.FIRLATMA_DIKEY, nz * HUCUM.FIRLATMA_YATAY);
        } catch (eH) {}
```
