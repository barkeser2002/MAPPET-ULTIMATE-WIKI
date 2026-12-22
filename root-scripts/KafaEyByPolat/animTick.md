# KafaEyByPolat.js — animTick() (satır 167)

[← KafaEyByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function animTick(c)
{
    var player = c.getServer().getPlayer(String(c.getValue("ad"))); // eğdirilen oyuncu

    if (player === null || player === undefined) return;

    var states = player.getStates();
    // Yeni bir animasyon başladıysa bunu bitir
    if (Number(c.getValue("loop")) !== Number(states.getNumber(K_LOOP))) return;

    var faz = String(c.getValue("faz"));
    var adim = Number(c.getValue("adim"));
    var yaw = Number(states.getNumber(K_YAW));
    var p0 = Number(states.getNumber(K_PITCH0));
    var bp = Number(c.getValue("baslangicPitch"));
    var pitch = EGIK_PITCH;
    var gecikme = 1;

    if (faz === "egil")
    {
        pitch = bp + (EGIK_PITCH - bp) * yumusat((adim + 1) / EGILME_TICK);

        if (adim + 1 >= EGILME_TICK)
        {
            faz = "tut";
            pitch = EGIK_PITCH;
        }
    }
    else if (faz === "tut")
    {
        // Script tekrar çalıştırılana kadar kafa eğik sabit kalır
        pitch = EGIK_PITCH;
        gecikme = TUTMA_ARALIK;
    }
    else
    {
        // "kalk": eski yüksekliğe yumuşakça dön
        pitch = bp + (p0 - bp) * yumusat((adim + 1) / KALKMA_TICK);

        if (adim + 1 >= KALKMA_TICK)
        {
            states.setNumber(K_AKTIF, 0);
            egdir(c, player, yaw, p0);
            try { player.unlockRotation(); } catch (err) {}
            try { player.unlockPosition(); } catch (err) {}

            return;
        }
    }

    egdir(c, player, yaw, pitch);
    states.setNumber(K_PITCH, pitch);

    if (HATA_AYIKLA && c.getValue("ilk") === true)
    {
        try { c.getSubject().send("§7[test] " + DURUM); } catch (err) {}
        c.setValue("ilk", false);
    }

    c.setValue("faz", faz);
    c.setValue("adim", faz === "tut" ? 0 : adim + 1);
    c.scheduleScript("animTick", gecikme);
}
```
