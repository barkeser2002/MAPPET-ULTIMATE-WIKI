# Kısayol tuşlarını scriptten kurma (setHotkey)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](kisayol-tuslari-2.md)

Tuşların çağırdığı fonksiyonlar aynı dosyadadır:

```javascript
function kalkan(c)
{
    c.getPlayer().send("Kalkan açıldı.");
}

function sarj(c)
{
    var p = c.getPlayer();
    var durum = p.getStates();

    if (c.getValue("down") == 1)
    {
        durum.setNumber("guc.sarj", c.getWorld().getTotalTime());
        return;
    }

    var tik = c.getWorld().getTotalTime() - durum.getNumber("guc.sarj");

    p.send("Şarj süresi: " + (tik / 20).toFixed(1) + " sn");
}
```

Kaldırmak için scriptin kendi tuşlarını sil:

```javascript
function kaldir(c)
{
    var sunucu = c.getServer();
    var tuslar = sunucu.getHotkeys();

    for (var i = 0; i < tuslar.size(); i++)
    {
        if (sunucu.getHotkeyScript(tuslar.get(i)) == "guc")
        {
            sunucu.removeHotkey(tuslar.get(i));
        }
    }
}
```

## Dikkat

- Her tikte çağırma: her `setHotkey` ve `removeHotkey` sunucu ayarları dosyasını yeniden yazar.
- Tuşlar bütün sunucu için ortaktır, oyuncuya özel değildir. Gücün kimde olduğunu fonksiyonun içinde denetle.
- Aynı tuşta iki tetikleyici varsa yalnızca listedeki ilki çalışır.
- Tuşun Minecraft'taki işini de durdurmak için: [Tuş bypass](tus-bypass.md).
