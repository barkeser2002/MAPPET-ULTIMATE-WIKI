# Rehber: Küre, krater ve yayılan dalga

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kure-ve-dalga.md)

`BLOK` en üstte bir kez üretilir (`mappet.createBlockState(...)`); döngü içinde her blok için yeniden üretme.

İlerleme durumu (merkez, sıradaki katman, açık bayrağı) state'te durduğu için dalga durdurulabilir ve kaldığı yerden sürer. Kapatma işlevi yalnızca bayrağı 0 yapar.

Merkezden dışa yayılan halka için katman yerine yarıçapı ilerlet: her adımda `r` ile `r + 1` arasındaki blokları işle.

```javascript
function halkaMi(dx, dz, r)
{
    var d2 = dx * dx + dz * dz;

    return d2 >= r * r && d2 < (r + 1) * (r + 1);
}
```

Etkiyi blokla birlikte oyunculara da uygulamak için küre içindekileri seçiciyle bul: `@a[x=..,y=..,z=..,r=50]`, bkz. [komut çalıştırma](../sohbet-ve-komut/komut-calistirma.md).

Dikkat edilecekler:

- Tick başına işlenen blok sayısını birkaç binle sınırla. En geniş katman bile fazlaysa katmanı da şeritlere böl.
- Kalıcı dönüşüm yapıyorsan geri alma yolunu baştan düşün: ya blokları kaydet ([kır ve onar](kir-ve-onar.md)) ya da bölgeyi önceden şematik olarak sakla.
- Dalga sürerken sunucu kapanırsa state kalır, döngü ölür. Açılışta ya da ilk kullanımda "açık ama dönmüyor" durumunu fark edip yeniden başlat, bkz. [nabız kontrolü](../zamanlama/nabiz-kontrolu.md).

Kaynak scriptler: `AbyssalGlitchDalga.js`, `nukleerpat.js`, `thanosay.js`, `guctasi.js`
