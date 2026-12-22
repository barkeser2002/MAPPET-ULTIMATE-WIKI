# amasyalimentalhistory.js — mhBagTick() (satır 1028)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](mhBagTick.md) · [sonraki](mhBagTick-3.md)

```javascript
                w.spawnParticles(mappet.getParticleType("witchMagic"), true, op2.x + (hp.x - op2.x) * f, op2.y + 1.3 + (hp.y - op2.y) * f, op2.z + (hp.z - op2.z) * f, 1, 0.08, 0.08, 0.08, 0.0);
            }

            w.spawnParticles(mappet.getParticleType("portal"), true, hp.x, hp.y + 2, hp.z, 8, 0.3, 0.2, 0.3, 0.6);
            w.spawnParticles(mappet.getParticleType("enchantmenttable"), true, hp.x, hp.y + 1.5, hp.z, 6, 0.4, 0.5, 0.4, 0.5);
        }
        catch (e3) {}

        var tk = Number(st.getNumber("mh_tk")) + 1;

        st.setNumber("mh_tk", tk);

        if (tk % 4 === 0)
        {
            try { c.getWorld().playSound("minecraft:block.portal.ambient", hp.x, hp.y, hp.z, 0.35, 1.3); } catch (e6) {}
        }

        if (!tamam)
        {
            var hizf = Number(st.getNumber("mh_hizf")) || 1;
            var ilerle = 100 * 500 / (AYAR.taramaSn * 1000) * ilerlemeHizi(makineSeviyesi(c)) / hizf;
            var yeni = Math.min(100, Number(st.getNumber("mh_tarama")) + ilerle);

            st.setNumber("mh_tarama", yeni);

            try { op.sendActionBar("§dZihin taranıyor... §f%" + Math.floor(yeni)); h.sendActionBar("§5Zihnin taranıyor... §f%" + Math.floor(yeni)); } catch (e4) {}

            if (yeni >= 100)
            {
                st.setNumber("mh_tamam", 1);
                st.setString("mh_tab", "film");
                st.setNumber("mh_idx", 0);
                bilgi(op, "Tarama tamamlandı! Ekran hazır (okunabilen gizlilik: " + GIZLILIK[sev] + ", " + metin(st.getString("mh_derin_ad")) + " tarama).");
```
