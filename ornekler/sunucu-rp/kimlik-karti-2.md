# Örnek: Kimlik kartı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](kimlik-karti.md) · [sonraki](kimlik-karti-3.md)

## Kod (devam)

```javascript
function form(c, p)
{
    var st = p.getStates(), ui = mappet.createUI(c, "handler").background();
    var kayitli = st.has("rp_kimlik_no");

    ui.label("§6§lNÜFUS MÜDÜRLÜĞÜ").rx(0.5, -90).ry(0.5, -80).wh(180, 14);
    ui.label("§7Ad").rx(0.5, -90).ry(0.5, -62).wh(180, 10);
    ui.textbox(String(st.getString("rp_ad")), 16).id("ad").rx(0.5, -90).ry(0.5, -52).wh(180, 18);
    ui.label("§7Soyad").rx(0.5, -90).ry(0.5, -30).wh(180, 10);
    ui.textbox(String(st.getString("rp_soyad")), 16).id("soyad").rx(0.5, -90).ry(0.5, -20).wh(180, 18);
    ui.label("§7Yaş").rx(0.5, -90).ry(0.5, 2).wh(180, 10);
    ui.trackpad(st.getNumber("rp_yas") || 25).id("yas").limit(18, 90, true).rx(0.5, -90).ry(0.5, 12).wh(180, 18);
    ui.button(kayitli ? "Güncelle (" + DEGISTIRME_BEDELI + " TL)" : "Kaydol").id("kaydet").rx(0.5, -90).ry(0.5, 40).wh(180, 20);
    ui.label("").id("not").rx(0.5, -90).ry(0.5, 66).wh(180, 14);

    p.openUI(ui, true);
}

// "aYŞE" -> "Ayşe"; harf dışı karakter varsa boş döner
function adDuzelt(s)
{
    s = String(s || "").trim();

    if (!/^[A-Za-zçğıöşüÇĞİÖŞÜ]{2,16}$/.test(s)) return "";

    var ilk = s.charAt(0), kalan = s.substring(1);

    ilk = ilk === "i" ? "İ" : ilk === "ı" ? "I" : ilk.toUpperCase();

    return ilk + kalan.replace(/I/g, "ı").replace(/İ/g, "i").toLowerCase();
}
```
