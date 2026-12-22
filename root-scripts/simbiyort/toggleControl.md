# simbiyort.js — toggleControl() (satır 308)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggleControl(c, s)
{
    var name = s.getName();
    var b = bonds[name];
    var err = ready(b);

    if (err !== "") return err;

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    if (b.mode === 0)
    {
        b.mode = 1;
        c.executeCommand("gamemode spectator " + name);
        title(host, "KONTROL SENDE DEĞİL", "Bedenin artık sana ait değil...", "dark_red");
        snd(host, "entity.enderdragon.growl", 0.6, 0.6, 24);
        burst(host, 1.4, 24);

        return "[4Konağı yönlendiriyorsun. Uç, o seni takip eder.";
    }

    b.mode = 0;
    host.unlockRotation();

    var hp = host.getPosition();

    c.executeCommand("gamemode " + NORMAL_MODE + " " + name);
    s.setPosition(hp.x, hp.y, hp.z);
    title(host, "KONTROL GERİ GELDİ", "Ama o hâlâ içinde...", "dark_purple");
    burst(host, 0.8, 16);

    return "[5Kontrolü bıraktın. Bağ sürüyor.";
}
```
