# amasyalimentalhistory.js — bagla() (satır 926)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bagla-2.md)

```javascript
// Başarıda "", hatada hata metni
function bagla(c, op, h, menzil)
{
    var st = PS(op);

    if (!operatorMu(c, op)) return "Makineyi kullanma yetkin yok.";
    if (bagliMi(op)) return "Makineye zaten bir denek bağlı.";
    if (h === null || h === undefined || !h.isPlayer()) return "Geçerli bir denek seç.";

    var ad = String(h.getName());

    if (lc(ad) === lc(op.getName())) return "Kendini makineye bağlayamazsın.";
    if (AYAR.korumali.indexOf(lc(ad)) >= 0) return ad + " makineye bağlanamaz (korumalı).";

    var hs = PS(h);

    if (metin(hs.getString("mh_bagli_op")) !== "" && Number(hs.getNumber("mh_bagli_bitis")) > simdi()) return ad + " zaten bir makineye bağlı.";
    if (Number(h.getDimension()) !== Number(op.getDimension()) || mesafe(op, h) > menzil) return ad + " çok uzakta (en fazla " + menzil + " blok).";

    var di = derinSecimi(op);

    st.setNumber("mh_cap", AYAR.derinlikler[di][1]);
    st.setNumber("mh_hizf", AYAR.derinlikler[di][2]);
    st.setString("mh_derin_ad", AYAR.derinlikler[di][0]);
    st.setString("mh_ara", "");
    st.setNumber("mh_sin", 0);
    st.setString("mh_hedef", ad);
    st.setNumber("mh_bas", simdi());
    st.setNumber("mh_tarama", 0);
    st.setNumber("mh_tamam", 0);
    st.setNumber("mh_idx", 0);
    st.setNumber("mh_oyna", 0);
    st.setString("mh_filtre", "hepsi");
    st.setNumber("mh_son", simdi());
    hs.setString("mh_bagli_op", String(op.getName()));
    hs.setNumber("mh_bagli_bitis", simdi() + 4000);

    denekEfektleri(h, true);
```
