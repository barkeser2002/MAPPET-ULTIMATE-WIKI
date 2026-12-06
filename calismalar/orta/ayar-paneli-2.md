# Çalışma O5: Ayar paneli

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ayar-paneli.md) · [sonraki](ayar-paneli-3.md)

## Çözüm

```javascript
var RENKLER = ["kırmızı", "mavi", "yeşil", "mor"];
var VARSAYILAN = { iz: true, menzil: 12, renk: "kırmızı" };

function ayarOku(p)
{
    var st = p.getStates();
    var renk = String(st.getString("ayar_renk"));

    return {
        iz: st.has("ayar_iz") ? st.getNumber("ayar_iz") === 1 : VARSAYILAN.iz,
        menzil: st.has("ayar_menzil") ? st.getNumber("ayar_menzil") : VARSAYILAN.menzil,
        renk: RENKLER.indexOf(renk) >= 0 ? renk : VARSAYILAN.renk
    };
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var a = ayarOku(p);
    var ui = mappet.createUI(c, "handler").background();

    ui.label("Ayarlar").rx(0.5, -80).ry(0.5, -76).wh(160, 14).labelAnchor(0.5, 0.5);
    ui.toggle("Parçacık izi", a.iz).id("iz").rx(0.5, -80).ry(0.5, -56).wh(160, 16);
    ui.label("Menzil").rx(0.5, -80).ry(0.5, -32).wh(60, 20).labelAnchor(0, 0.5);
    ui.trackpad(a.menzil).id("menzil").limit(2, 32, true).rx(0.5, -10).ry(0.5, -32).wh(90, 20);
    ui.stringList(RENKLER, RENKLER.indexOf(a.renk)).id("renk").rx(0.5, -80).ry(0.5, -6).wh(160, 58);
    ui.button("Kaydet").id("kaydet").rx(0.5, -80).ry(0.5, 58).wh(160, 20);

    p.openUI(ui, true);
}
```
