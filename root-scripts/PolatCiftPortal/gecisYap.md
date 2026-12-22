# PolatCiftPortal.js — gecisYap() (satır 756)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecisYap(c, sahip, q, ad, S, tick)
{
    S.gecis += 1;
    S.son = tick;

    // Efektler için dünya (oyuncunun dünyası, yoksa script dünyası)
    var world = null;

    try { world = q.getWorld(); } catch (e0) {}

    if (!world) world = c.getWorld();

    var altY = S.y0 + ALT_Y;
    var ustY = S.y0 + KAFA_UZUNLUK + UST_Y;

    hasarVer(c, sahip, q);

    if (olduMu(q))
    {
        oluEfekti(world, S, altY);

        return false;
    }

    // Alt portaldaki darbe + dikey şimşek + üst portaldan çıkış patlaması (v3)
    gecisEfekti(world, S, altY, ustY);

    // Üst portalın içinden çık
    q.setPosition(S.x, ustY - UST_GIRIS, S.z);
    hiziSifirla(q);   // geri tepme / eski hız savurmasın: portalın tam içinde dur

    // Yavaş süzülme (1.12.2'de levitation seviye 254 = negatif seviye = yavaş aşağı)
    c.executeCommand("effect " + ad + " minecraft:levitation " + SUZUL_SURE + " " + SUZUL_SEVIYE + " true");

    if (MESAJ_HEDEF) q.send("§5[Portal] §fPortal seni çekiyor... (geçiş " + S.gecis + ")");
    if (BILDIR_SAHIP && sahip) sahip.send("§7[Portal] " + ad + " geçiş #" + S.gecis + ": -" + HASAR + " can");

    return true;
}
```
