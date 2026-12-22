# simbiyort.js — toggleRage() (satır 344)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggleRage(c, s)
{
    var b = bonds[s.getName()];
    var err = ready(b);

    if (err !== "") return err;
    if (b.rage > 0) return "[cÖfke zaten aktif.";
    if (b.cdRage > 0) return "[cÖfke hazır değil: " + secs(b.cdRage) + " sn";

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    b.rage = RAGE_TIME;
    b.cdRage = CD_RAGE + RAGE_TIME;

    title(host, "Ö F K E", "Kan kaynıyor...", "dark_red");
    snd(host, "entity.enderdragon.growl", 0.7, 0.5, 28);
    burst(host, 1.8, 32);

    return "[4Öfke başladı (" + secs(RAGE_TIME) + " sn).";
}
```
