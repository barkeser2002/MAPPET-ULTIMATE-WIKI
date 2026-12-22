# Örnek: Ehliyet sınavı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ehliyet-sinavi.md) · [sonraki](ehliyet-sinavi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates(), kalan = st.getNumber("rp_sinav_an") + BEKLEME_MS - Date.now();

    if (st.getNumber("rp_ehliyet") === 1) { p.send("§7Zaten ehliyetin var."); return; }
    if (kalan > 0) { p.send("§cYeniden girmek için " + Math.ceil(kalan / 60000) + " dakika bekle."); return; }
    if (st.getNumber("rp_para") < UCRET) { p.send("§cSınav ücreti " + UCRET + " TL."); return; }

    st.setNumber("rp_para", st.getNumber("rp_para") - UCRET);
    st.setNumber("rp_sinav_an", Date.now());
    mappet.set("sinav." + p.getUniqueId(), JSON.stringify({ sira: 0, dogru: 0 }));
    soruAc(c, p, 0);
}

function soruAc(c, p, sira)
{
    var s = SORULAR[sira], ui = mappet.createUI(c, "handler").background();

    ui.label("§6Soru " + (sira + 1) + "/" + SORULAR.length).rx(0.5, -110).ry(0.5, -70).wh(220, 14);
    ui.label("§f" + s.soru).rx(0.5, -110).ry(0.5, -52).wh(220, 14);

    // Soru numarası kimlikte: çift tıklama sonraki soruya cevap sayılmaz
    for (var i = 0; i < s.secenek.length; i++)
    {
        ui.button(s.secenek[i]).id("s" + sira + "_" + i).rx(0.5, -110).ry(0.5, -30 + i * 24).wh(220, 20);
    }

    p.openUI(ui, true);
}
```
