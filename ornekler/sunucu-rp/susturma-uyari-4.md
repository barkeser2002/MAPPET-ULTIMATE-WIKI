# Örnek: Susturma ve uyarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](susturma-uyari-3.md) · [sonraki](susturma-uyari-5.md)

## Kod (devam)

```javascript
function uyar(p, h, sebep)
{
    if (sebep.length < 3) { p.send("§7Kullanım: §f!uyar <oyuncu> <sebep>"); return; }

    var st = h.getStates(), sayi = st.getNumber("rp_uyari") + 1;

    st.setNumber("rp_uyari", sayi % UYARI_SINIRI);
    kaydet(p, h, "uyarı", sebep);
    h.sendTitle("§cUYARI");
    h.send("§cUyarı aldın (" + sayi + "/" + UYARI_SINIRI + "): §f" + sebep);
    p.send("§a" + h.getName() + " uyarıldı (" + sayi + "/" + UYARI_SINIRI + ").");

    // Daha uzun bir susturması sürüyorsa kısaltma
    if (sayi >= UYARI_SINIRI && st.getNumber("rp_sus") < Date.now() + OTOMATIK_DK * 60000)
    {
        sustur(p, h, OTOMATIK_DK, UYARI_SINIRI + " uyarı");
    }
}

function sicilOku(h)
{
    try { return JSON.parse(String(h.getStates().getString("rp_sicil")) || "[]"); }
    catch (e) { return []; }
}

function kaydet(p, h, is, sebep)
{
    var l = sicilOku(h);

    l.push({ an: Date.now(), kim: String(p.getName()), is: is, sebep: sebep.slice(0, 100) });
    h.getStates().setString("rp_sicil", JSON.stringify(l.slice(-SICIL_BOYU)));
    mappet.getLogger().info("sicil: " + h.getName() + " " + is + " (" + p.getName() + ") " + sebep);
}

function sicilGoster(p, h)
{
    var l = sicilOku(h);

    p.send("§6" + h.getName() + " sicili §7(" + l.length + " kayıt)");

    l.slice(-8).forEach(function (k)
    {
        var d = new Date(k.an + 3 * 3600000);                    // UTC+3

        p.send("§8" + d.getUTCDate() + "." + (d.getUTCMonth() + 1) + " §f" + k.is + " §7" + k.sebep + " §8(" + k.kim + ")");
    });
}
```
