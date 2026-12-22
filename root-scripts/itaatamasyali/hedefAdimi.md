# itaatamasyali.js — hedefAdimi() (satır 577)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hedefAdimi-2.md)

```javascript
// Bir oyuncunun bir animasyon adimi. false = bitti (kaydi sil)
function hedefAdimi(c, player, e, now)
{
    var states = player.getStates();
    var yaw = Number(states.getNumber(K_YAW));
    var p0 = Number(states.getNumber(K_PITCH0));
    var pitch = A.pitch;

    if (e.faz === "egil")
    {
        pitch = e.bp + (A.pitch - e.bp) * yumusat((e.adim + 1) / A.egilme);

        if (e.adim + 1 >= A.egilme)
        {
            e.faz = "tut";
            e.adim = 0;
            e.t0 = now;
            e.pk = now;
            pitch = A.pitch;
        }
        else e.adim++;
    }
    else if (e.faz === "tut")
    {
        // Script tekrar calistirilana kadar kafa egik sabit kalir
        pitch = A.pitch;

        // Govde pozu zaman zaman kontrol edilir (morph degistiyse yeniden uygulanir)
        if (now - e.pk >= POZ_KONTROL_TICK * 50)
        {
            pozKontrol(player, states);
            e.pk = now;
        }

        if (A.efekt && now - e.ef >= 900) { efekt(player, "tut"); e.ef = now; }

        // otomatik kalkma
        if (A.oto > 0 && now - e.t0 >= A.oto * 1000)
        {
            e.faz = "kalk";
            e.adim = 0;
            e.bp = A.pitch;
            pozKaldir(player, states);
        }
    }
    else
    {
        // "kalk": eski yuksekliye yumusakca don
        pitch = e.bp + (p0 - e.bp) * yumusat((e.adim + 1) / A.kalkma);

        if (e.adim + 1 >= A.kalkma)
        {
            states.setNumber(K_AKTIF, 0);
            pozKaldir(player, states);
            egdir(c, player, yaw, p0);

            try { player.unlockRotation(); } catch (err) {}
            try { player.unlockPosition(); } catch (err) {}
```
