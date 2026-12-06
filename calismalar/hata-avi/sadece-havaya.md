# Hata avı H12: Yere bakınca çalışmayan eşya

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sadece-havaya-2.md)

**Düzey:** başlangıç · **Konu:** [sağ tıkın üç tetikleyicisi](../../rehberler/esya-tetikleyici/sag-tik.md)

## Hatalı kurulum

Bu kez hata kodda değil, eşyanın ayarında. Script doğru:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.applyPotion(mappet.getPotion("speed"), 200, 1, false);
    p.sendActionBar("§bHız 10 saniye açık.");
}
```

Eşyanın tetikleyicileri:

```
InteractWithAir:     script bloğu, hiz.js
InteractWithBlock:   (boş)
InteractWithEntity:  (boş)
```

## Belirti

Oyuncular "eşya bazen çalışmıyor" diyor. Açık alanda ufka bakarken çalışıyor; kavgada, koşarken, kapalı yerde çoğu zaman çalışmıyor. Tekrar tekrar tıklayınca "bir ara" çalışıyor.

## İpucu

Çalışmadığı anlarda oyuncu nereye bakıyor?

## Neden

Sağ tıkta üç tetikleyiciden yalnızca biri çalışır. `InteractWithAir`, bakış doğrusu erişim mesafesi içinde bir bloğa ya da bir varlığa değmiyorsa çalışır. Oyuncu yere, duvara ya da yakındaki birine bakıyorsa öbür iki tetikleyiciden biri çalışır; onlar boş olduğu için hiçbir şey olmaz.

Kavgada oyuncu neredeyse her zaman rakibine ya da yere bakar. Eşya tam da en çok gerektiği anda susar.

Arşivdeki 9.750 scriptli eşyanın 702'sinde yalnızca bu tetikleyici dolu.

## Düzeltilmiş kurulum

```
InteractWithAir:     script bloğu, hiz.js
InteractWithBlock:   script bloğu, hiz.js
InteractWithEntity:  script bloğu, hiz.js
```

Bloğa tıklamanın kendi etkisini (sandık açma, blok koyma) istemiyorsan scriptte iptal et:
