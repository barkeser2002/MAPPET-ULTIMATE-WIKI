# uzaytasi.js — aksiyon() (satır 2241)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](aksiyon-2.md)

```javascript
function aksiyon(c, p, id, data)
{
    var st = p.getStates();

    function v(k) { return data.has(k) ? String(data.getString(k)) : ayarMetin(p, "uzd_" + k); }
    function degistir(k, varsayilan) { ayarYaz(p, k, ayarSayi(p, k, varsayilan) === 1 ? 0 : 1); }

    // ---------- Merkez: yetenekler ----------
    if (id.indexOf("a_h_") === 0)
    {
        var ab = id.substring(4);

        if (!YETENEKLER[ab]) return hata("Bilinmeyen yetenek.");

        if (ab === "portal")
        {
            var ay = portalAyar(p);
            var bekliyor = jOku(p, "uz_bekleyen", null) !== null && ay.b === "bekle";

            if (ay.a === 1 || bekliyor) return sonucIsle(c, p, yetenekKullan(c, p, "portal"));
        }

        return hedefBaslat(c, p, ab);
    }

    if (id.indexOf("a_bd_") === 0) return sonucIsle(c, p, yetenekKullan(c, p, "boyut", Number(id.substring(5))));
    if (id === "a_geri") return sonucIsle(c, p, yetenekKullan(c, p, "geri"));

    if (id === "a_kapat_hepsi")
    {
        var n = etkilerKapat(c, String(p.getName()));

        return n > 0 ? basari(n + " etki kapatıldı.") : hata("Açık etkin yok.");
    }

    // ---------- Yetenek ayarları ----------
    if (id === "a_kafes_mod") { degistir("uz_kafes_mod", 0); return ""; }
```
