# amasyalimentalhistory.js — direncDene() (satır 856)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// Denek sohbetten direnirse taramayı geri iter
function direncDene(c, p, msg)
{
    if (!AYAR.direnc) return;

    var st = PS(p);
    var opAd = metin(st.getString("mh_bagli_op"));

    if (opAd === "" || Number(st.getNumber("mh_bagli_bitis")) <= simdi()) return;

    var m = sadelestir(msg);
    var uyum = false;

    for (var i = 0; i < AYAR.direncIfadeleri.length; i++)
    {
        var f = sadelestir(AYAR.direncIfadeleri[i]);

        if (m === f || (" " + m + " ").indexOf(" " + f + " ") >= 0) uyum = true;
    }

    if (!uyum) return;
    if (simdi() - Number(st.getNumber("mh_direnc_t")) < AYAR.direncBeklemeMs) return;

    st.setNumber("mh_direnc_t", simdi());

    var op = c.getServer().getPlayer(opAd);

    if (op === null || op === undefined) return;

    var os = PS(op);

    if (Number(os.getNumber("mh_tamam")) === 1) { bilgi(p, "Tarama tamamlandı; direnmenin artık bir faydası yok..."); return; }

    var guc = AYAR.direncGuc + kalkanSeviyesi(p.getName()) * 3;

    os.setNumber("mh_tarama", Math.max(0, Number(os.getNumber("mh_tarama")) - guc));
    os.setNumber("mh_direnc_son", simdi());
    bilgi(p, "Zihnini zorluyorsun! Tarama %" + guc + " geriledi.");
    bilgi(op, "Denek direniyor! Tarama %" + guc + " geriledi.");

    try { c.getWorld().playSound("minecraft:entity.wither.hurt", p.getPosition().x, p.getPosition().y, p.getPosition().z, 0.5, 1.6); } catch (e1) {}
}
```
