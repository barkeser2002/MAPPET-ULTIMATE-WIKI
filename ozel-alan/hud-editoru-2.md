# Özel alan: HUD editörü

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](hud-editoru.md)

## Scriptten değiştirme

`setupHUD`, `changeHUDMorph` ve `closeHUD` ortak scriptteki gibi çalışır; ad önce kendi alanında aranır. `durum` adlı HUD'un ilk morph'unu cana göre değiştiren script:

```javascript
function main(c)
{
    var s = c.getSubject();
    var az = s.getHp() <= 10;
    var yazi = mappet.createCompound();

    yazi.setString('Name', 'label');
    yazi.setString('Label', az ? 'Canın az!' : 'İyisin');
    yazi.setInt('Color', az ? 0xff4040 : 0x5ee07a);

    s.setupHUD('durum');
    s.changeHUDMorph('durum', 0, yazi);
}
```

`changeHUDMorph` çağrısındaki ikinci değer, morph'un HUD içindeki sırasıdır ve 0'dan başlar. HUD'da en az bir morph olmalıdır.

Kendiliğinden yenilensin istiyorsan scripte [zamanlayıcı](olaylar-ve-tuslar.md) ver, örneğin yarım saniyede bir. Her çalışma [işlem hakkından](sinirlar.md) gider; gereğinden sık çalıştırma.

## Dikkat

- `c.getServer().getHUDs()` ortak HUD'larla çalışır. Oradan kaydettiğin HUD kendi alanına değil, ortak panele gider.
- Aynı adda hem özel hem ortak HUD varsa özel script kendi HUD'unu açar.
- HUD'u kaydedince onu ekranında gören herkeste yenisi görünür.
