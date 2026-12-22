# States-Polat.js — handler() (satır 44)

[← States-Polat.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var oyuncu = c.getSubject();
    var uiContext = oyuncu.getUIContext();
    var son = uiContext.getLast();

    if (son === "kendi_sil")
    {
        oyuncu.closeUI();

        oyuncu.getStates().clear();

        oyuncu.send("§aKendi state'leriniz silindi!");
    }
    else if (son === "herkes_sil")
    {
        oyuncu.closeUI();

        var pos = oyuncu.getPosition();
        var dunya = c.getWorld();
        var yakindakiler = dunya.getEntities(pos.x, pos.y, pos.z, 1000000);
        var sayac = 0;

        for (var i = 0; i < yakindakiler.length; i++)
        {
            var hedef = yakindakiler[i];

            if (hedef && hedef.isPlayer())
            {
                hedef.getStates().clear();
                sayac++;
            }
        }

        oyuncu.send("§cSunucudaki tüm oyuncuların (" + sayac + " kişi) state'leri silindi!");
    }
}
```
