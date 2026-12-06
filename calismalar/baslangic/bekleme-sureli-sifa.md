# Çalışma B4: Bekleme süreli şifa

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bekleme-sureli-sifa-2.md)

**Düzey:** başlangıç · **Süre:** 15 dk · **Önce oku:** [bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md), [hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)

## Görev

Oyuncuyu 3 kalp (6 can) iyileştiren bir script yaz:

- 10 saniyede bir kullanılabilsin. Erken basılırsa kalan süreyi saniye olarak göstersin.
- Can, en yüksek canı geçmesin.
- Canı zaten tam olan oyuncunun bekleme süresi harcanmasın.

## İpuçları

- Son kullanım anını `Date.now()` ile state'e yaz. Fark milisaniyedir.
- Kayıt yokken `getNumber` 0 döner; ilk kullanımda fark çok büyük çıkar ve yetenek çalışır. Ayrıca "ilk kullanım mı" diye sormana gerek kalmaz.

## Çözüm

```javascript
var MIKTAR = 6, BEKLEME_MS = 10000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var gecen = Date.now() - st.getNumber("sifa_son");

    if (gecen < BEKLEME_MS)
    {
        var kalan = Math.ceil((BEKLEME_MS - gecen) / 1000);

        p.sendActionBar("§cŞifa hazır değil: §e" + kalan + " sn");

        return;
    }

    if (p.getHp() >= p.getMaxHp())
    {
        p.sendActionBar("§7Canın zaten tam.");

        return;
    }

    st.setNumber("sifa_son", Date.now());
    p.setHp(Math.min(p.getMaxHp(), p.getHp() + MIKTAR));
    p.sendActionBar("§a+" + (MIKTAR / 2) + " kalp");
}
```
