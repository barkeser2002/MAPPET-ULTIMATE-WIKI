# KaranlikKollar.js — ekHasar() (satır 575)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedefe tam miktar hasar verir: önce saldıran adına normal hasar, zırh / vuruş
// bağışıklığı yüzünden eksik kalırsa kalan kısmı doğrudan düşer. Hasar verildiyse true.
function ekHasar(p, e, miktar)
{
    if (miktar <= 0) return false;

    try
    {
        if (e.isPlayer())
        {
            var gm = Number(e.getGameMode());

            if (gm === 1 || gm === 3) return false;     // yaratıcı / izleyici moddakine hasar verilmez
        }

        var once = Number(e.getHp());

        if (once <= 0) return false;

        var hedefHp = once - miktar;

        try { e.damageAs(p, miktar); }
        catch (e1) { try { e.damage(miktar); } catch (e2) {} }

        var simdi = Number(e.getHp());

        if (simdi > 0 && simdi > Math.max(0, hedefHp) + 0.5)
        {
            if (hedefHp <= 0) e.kill();
            else e.setHp(hedefHp);
        }

        return true;
    }
    catch (err)
    {
        mappet.getLogger().error("kara_kollar ek hasar hatasi: " + err);

        return false;
    }
}
```
