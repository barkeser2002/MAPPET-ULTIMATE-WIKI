# Örnek: Topluluk görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](topluluk-gorevi-2.md) · [sonraki](topluluk-gorevi-4.md)

## Kod (devamı)

```javascript
function odulVer(p, st, on)
{
    var katki = st.getNumber(on + ".katki." + p.getName());
    var alindi = on + ".odul." + p.getName();

    if (katki < EN_AZ_KATKI || st.getNumber(alindi) === 1)
    {
        p.send("§6[" + AD + "] §f" + (katki < EN_AZ_KATKI ? "Köprü bitti, bir dahakine senden de bekleriz." : "Köprü hâlâ sapasağlam!"));
        return;
    }

    st.setNumber(alindi, 1);
    p.giveItem(mappet.createItem(ODUL.esya, ODUL.adet), true, true);
    p.send("§6[" + AD + "] §f" + katki + " " + ESYA_ADI + " taşıdın. Bu senin hakkın.");
}

function pano(p, st, on)
{
    var toplam = st.getNumber(on + ".toplam");
    var ilk = siralama(st, on + ".katki.");
    var ui = mappet.createUI().background();          // buton yok, handler da gerekmez
    var g = ui.graphics();

    g.rx(0.5, -110).ry(0.5, -75).wh(220, 150);
    g.rect(0, 0, 220, 150, 0xe0141a22);
    g.text("§6" + BASLIK, 110, 14, 0xffffff, 0.5, 0.5);
    g.rect(10, 28, 200, 8, 0xff0a0d12);
    g.rect(10, 28, Math.floor(200 * Math.min(1, toplam / HEDEF)), 8, 0xffffa726);
    g.text(toplam + " / " + HEDEF + " " + ESYA_ADI, 110, 46, 0xcccccc, 0.5, 0.5);

    for (var i = 0; i < ilk.length && i < 5; i++)
    {
        g.text((i + 1) + ". " + ilk[i].ad, 14, 62 + i * 13, ilk[i].ad === String(p.getName()) ? 0xffee58 : 0xffffff);
        g.text(String(ilk[i].adet), 206, 62 + i * 13, 0xaaaaaa, 1, 0);
    }

    if (ilk.length === 0) g.text("Henüz kimse bağış yapmadı.", 110, 80, 0x888888, 0.5, 0.5);

    g.text("Elinde " + ESYA_ADI + " varken sağ tıkla", 110, 138, 0x888888, 0.5, 0.5);
    p.openUI(ui);
}
```
