# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](aksiyon-2.md)

```javascript
function aksiyon(c, p, id, data)
{
    var st = PS(p);
    var self = String(p.getName());

    function v(k) { return data.has(k) ? String(data.getString(k)) : metin(st.getString("mhd_" + k)); }
    function temizTaslak(a) { for (var i = 0; i < a.length; i++) st.setString("mhd_" + a[i], ""); }

    // ---------- Karakter anı defteri (herkes) ----------
    if (id === "a_agiz")
    {
        st.setNumber("mh_agiz", ((Number(st.getNumber("mh_agiz")) || 1) % 3) + 1);

        return "";
    }

    if (id === "a_ani_ekle")
    {
        var gz = Number(st.getNumber("mh_agiz")) || 1;
        var yil = Number(temiz(v("f_ayil"), 4));
        var e = aniEkle(c, self, isNaN(yil) ? 0 : yil, v("f_abas"), v("f_ayazi"), gz, self);

        if (e === "") temizTaslak(["f_ayil", "f_abas", "f_ayazi"]);

        return bas(e, "Anı deftere işlendi.");
    }

    if (id === "a_ani_sil")
    {
        var sec = ilkKelime(metin(st.getString("mhs_q_mani")));
        var l = anilar(c, self);
        var hedefId = -1;

        for (var i = 0; i < l.length; i++) if (("#" + l[i].id) === sec) hedefId = l[i].id;

        if (hedefId < 0 && l.length > 0) hedefId = l[0].id;
        if (hedefId < 0) return "§cSilinecek anı yok.";

        aniSil(c, self, hedefId);
        st.setString("mhs_q_mani", "");

        return "§aAnı silindi.";
    }

    // ---------- Buradan sonrası operatör ----------
    if (!operatorMu(c, p)) return "§cMakineyi kullanma yetkin yok.";

    if (id === "a_bagla_sec")
    {
        var ad = ilkKelime(metin(st.getString("mhs_q_denek")));

        if (ad === "" || ad === "(boş)") return "§cÖnce listeden bir denek seç.";
```
