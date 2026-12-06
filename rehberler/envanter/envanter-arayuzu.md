# Rehber: Envanter arayüzü: başkasının eşyalarını gösterme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](envanter-arayuzu-2.md)

Bir oyuncunun envanterini menüde göstermek için her dolu yuvaya bir eşya bileşeni konur. Yuva numarasını ekran konumuna çeviren işlev oyunun envanter düzenini taklit eder:

```javascript
var IZGARA_X = 12, IZGARA_Y = 30, ARALIK = 20, BOYUT = 18;

function slotKonum(i)
{
    var sutun, y;

    if (i >= 9 && i <= 35)                 // ana envanter, 3 sıra
    {
        sutun = (i - 9) % 9;
        y = IZGARA_Y + Math.floor((i - 9) / 9) * ARALIK;
    }
    else if (i <= 8)                       // alt çubuk, küçük boşlukla
    {
        sutun = i;
        y = IZGARA_Y + 3 * ARALIK + 8;
    }
    else                                   // zırh ve sol el
    {
        sutun = i - 36;
        y = IZGARA_Y + 4 * ARALIK + 16;
    }

    return { x: IZGARA_X + sutun * ARALIK, y: y };
}
```

`ui.item` normalde tıklanınca eşya seçici açan bir giriş bileşenidir. Yalnızca göstermek için kapatılır ve tıklamayı yakalamak için üstüne aynı boyutta bir tıklama alanı konur:

```javascript
function izgaraCiz(ui, envanter)
{
    for (var i = 0; i < envanter.size(); i++)
    {
        var st = envanter.getStack(i);

        if (!st || st.isEmpty()) continue;

        var k = slotKonum(i);

        ui.item(st).id("i" + i).enabled(false).xy(k.x, k.y).wh(BOYUT, BOYUT);
        ui.click().id("s" + i).xy(k.x, k.y).wh(BOYUT, BOYUT).tooltip(st.getDisplayName());
    }
}
```

Kimlikler yuva numarasını taşır (`s12`); işleyicide numara geri çıkarılır:
