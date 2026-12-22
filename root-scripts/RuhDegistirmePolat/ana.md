# RuhDegistirmePolat.js — ana() (satır 205)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ana-2.md)

```javascript
function ana(c)
{
    var p = c.getSubject();

    if (!oyuncuMu(p)) return;

    var st = p.getStates();

    if (AYAR.kullanicilar.length > 0 && AYAR.kullanicilar.indexOf(lc(p.getName())) < 0)
    {
        mesaj(p, "Bu scripti kullanamazsın.");

        return;
    }

    // Eğilerek: seçimi ve çalışan takası iptal et
    if (p.isSneaking())
    {
        st.add("tk_kimlik", 1);   // çalışan bir takas varsa bir sonraki tick'te kendini iptal eder
        secimiTemizle(st);
        mesaj(p, "Seçim ve çalışan takas iptal edildi.");

        return;
    }

    var u1 = String(st.getString("tk_1"));

    if (u1 !== "" && simdi() - Number(st.getNumber("tk_1_zaman")) > AYAR.secimSuresiSn * 1000)
    {
        secimiTemizle(st);
        u1 = "";
        mesaj(p, "İlk seçimin süresi doldu, baştan seç.");
    }

    var r = p.rayTrace(AYAR.menzil);

    if (!r.isEntity())
    {
        mesaj(p, "Bir oyuncuya bak (en fazla " + AYAR.menzil + " blok).");

        return;
    }

    var h = r.getEntity();

    if (!oyuncuMu(h)) { mesaj(p, "Baktığın şey bir oyuncu değil."); return; }

    var red = hedefRedSebebi(c, h);

    if (red !== "") { mesaj(p, red); return; }

    // --- 1. kişi ---
    if (u1 === "")
    {
        st.setString("tk_1", String(h.getUniqueId()));
        st.setString("tk_1_ad", String(h.getName()));
        st.setNumber("tk_1_zaman", simdi());
        mesaj(p, "1. kişi: §e" + h.getName() + "§f. Şimdi 2. kişiye bakıp scripti tekrar çalıştır.");

        return;
    }

    // --- 2. kişi ---
    var h1 = c.getServer().getEntity(u1);
```
