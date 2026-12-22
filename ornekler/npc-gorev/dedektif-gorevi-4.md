# Örnek: Dedektif görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](dedektif-gorevi-3.md) · [sonraki](dedektif-gorevi-5.md)

## Kod (devamı)

```javascript
function defter(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates();
    var durum = st.getNumber(OLAY + ".acik");

    if (durum === 2) { p.send("§9[Komiser] §fSuçlu parmaklıklar ardında, eline sağlık."); return; }

    if (durum === 0)
    {
        st.setNumber(OLAY + ".acik", 1);
        p.send("§9[Komiser] §fDeğirmen dün gece yandı. Çevreye bak, tanıklarla konuş, sonra bana gel.");
        return;
    }

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics();

    g.rx(0.5, -150).ry(0.5, -100).wh(300, 200);
    g.rect(0, 0, 300, 200, 0xf0261d14);
    g.text("§6" + BASLIK, 10, 8, 0xffffff);

    var y = 26;

    for (var id in IPUCLARI)
    {
        var bulundu = st.has(OLAY + ".iz." + id);

        g.text(bulundu ? "§e• " + IPUCLARI[id].ad : "§8• ???", 10, y, 0xffffff);

        if (bulundu) g.text("§7  " + IPUCLARI[id].not, 10, y + 10, 0xffffff);

        y += 22;
    }

    var yeter = kacTane(st) >= GEREKEN;
    var x = -145;

    ui.label(yeter ? "Kimi suçluyorsun?" : "Suçlama için en az " + GEREKEN + " ipucu gerek.")
        .rx(0.5, -140).ry(0.5, 46).wh(280, 12);

    for (var s in SUPHELILER)
    {
        ui.button(SUPHELILER[s]).id("suc_" + s).rx(0.5, x).ry(0.5, 66).wh(94, 20).enabled(yeter);
        x += 98;
    }

    p.openUI(ui, true);
}
```
