# Örnek: Sunucu menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](sunucu-menusu-3.md)

## Kod (devam)

```javascript
function calistir(c, p, m)
{
    // Kontrol burada yeniden yapılır: soluk düğme tek başına koruma değildir
    if (m.yetki && !yetkiliMi(p)) return;

    if (m.birKez)
    {
        if (p.getStates().getNumber("menu_alindi_" + m.birKez) === 1) return;

        p.getStates().setNumber("menu_alindi_" + m.birKez, 1);
    }

    var deger = m.deger.replace(/\{ad\}/g, String(p.getName()));

    if (m.tur === "script") { p.executeScript(deger); return; }     // yeni menü bunun yerini alır

    p.closeUI();

    if (m.tur === "komut") p.executeCommand(deger);
    else if (m.tur === "sunucu") c.executeCommand(deger);
    else
    {
        var satirlar = deger.split("\n");

        for (var i = 0; i < satirlar.length; i++) p.send(satirlar[i]);
    }
}
```

## Geliştirme fikirleri

- Düğmeye bekleme süresi eklemek.
- Alt menü için `tur: "script"` ile ikinci bir menü scripti açmak.

## İlgili sayfalar

- [Rehber: yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md)
- [Rehber: komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md)
- [Rehber: oyun salonu, tek menüden çok oyun](../../rehberler/oyunlar/oyun-salonu.md)
- [Rehber: yerleşim (rx, ry, wh, anchor)](../../rehberler/arayuz/yerlesim.md)
