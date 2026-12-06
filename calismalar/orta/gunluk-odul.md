# Çalışma O3: Günlük ödül ve seri

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](gunluk-odul-2.md)

**Düzey:** orta · **Süre:** 25 dk · **Önce oku:** [rekor ve sayaç](../../rehberler/veri-saklama/rekor-ve-sayac.md), [eşya oluşturma](../../rehberler/envanter/esya-olusturma.md)

## Görev

Günde bir kez alınan bir ödül scripti yaz:

- Oyuncu aynı gün ikinci kez isterse "bugün aldın" desin.
- Art arda gelinen her gün seri bir artsın; bir gün atlanırsa seri 1'e dönsün.
- Ödül, seri kadar altın külçe olsun, en çok 7.
- Gün, sunucunun saat dilimine göre gece yarısında değişsin.

## İpuçları

- "Son aldığından beri 24 saat geçti mi" diye bakma; oyuncu her gün biraz daha geç gelmek zorunda kalır. Gün numarası sakla.
- `Date.now()` milisaniyedir ve UTC'dir. Bir gün 86.400.000 milisaniyedir; bölüp aşağı yuvarlarsan gün numarası çıkar. Saat farkını bölmeden önce ekle.

## Çözüm

```javascript
var SAAT_FARKI = 3;                              // Türkiye: UTC+3
var ODUL = "minecraft:gold_ingot", EN_COK = 7;

function bugun()
{
    return Math.floor((Date.now() + SAAT_FARKI * 3600000) / 86400000);
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var gun = bugun();
    var son = st.getNumber("odul_gun");

    if (son === gun)
    {
        p.send("§7Bugünkü ödülünü aldın. Yarın yine gel.");

        return;
    }

    var seri = (son === gun - 1) ? st.getNumber("odul_seri") + 1 : 1;
    var adet = Math.min(seri, EN_COK);

    st.setNumber("odul_gun", gun);
    st.setNumber("odul_seri", seri);

    p.giveItem(mappet.createItem(ODUL, adet));
    p.send("§aGünlük ödül: §f" + adet + " altın §7(seri: " + seri + " gün)");
}
```
