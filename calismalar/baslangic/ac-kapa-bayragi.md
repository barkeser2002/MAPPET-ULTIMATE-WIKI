# Çalışma B3: Aç/kapa bayrağı: gece görüşü

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ac-kapa-bayragi-2.md)

**Düzey:** başlangıç · **Süre:** 15 dk · **Önce oku:** [state temelleri](../../rehberler/veri-saklama/state-temelleri.md), [iksir etkileri](../../rehberler/efektler/iksir-etkileri.md)

## Görev

Aynı tuşla açılıp kapanan bir gece görüşü scripti yaz:

- İlk çalıştırmada gece görüşü etkisini versin ve "AÇIK" yazsın.
- İkinci çalıştırmada etkiyi kaldırsın ve "KAPALI" yazsın.
- Açık mı kapalı mı olduğu oyuncu sunucudan çıkıp girse de hatırlansın.

## İpuçları

- State'te boolean yoktur. Bayrak 0 ve 1 olarak yazılır, `getNumber(...) === 1` diye okunur.
- İksir türü `mappet.getPotion("night_vision")` ile alınır. Süre tick cinsindendir, 20 tick bir saniyedir.

## Çözüm

```javascript
var SURE = 20 * 60 * 10;   // 10 dakika

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var gece = mappet.getPotion("night_vision");

    if (st.getNumber("gg_acik") === 1)
    {
        st.setNumber("gg_acik", 0);
        p.removePotion(gece);
        p.sendActionBar("§7Gece görüşü: §cKAPALI");

        return;
    }

    st.setNumber("gg_acik", 1);
    p.applyPotion(gece, SURE, 0, false);
    p.sendActionBar("§7Gece görüşü: §aAÇIK");
}
```

## Neden böyle

- Önce "açık mı" diye bakıp kapatıyor, değilse açıyoruz. Kayıt hiç yokken `getNumber` 0 döner, yani ilk çalıştırma kendiliğinden "kapalıydı, aç" yoluna girer.
- `applyPotion` değerleri sırasıyla tür, süre, seviye (0 birinci seviye) ve parçacık gösterilsin mi.
- `removePotion` etkiyi kimin verdiğine bakmaz; oyuncunun iksir içerek aldığı gece görüşünü de siler.
