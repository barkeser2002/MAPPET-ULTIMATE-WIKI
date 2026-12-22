# Hata avı H20: Rekoru hep kıran oyuncu

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sifir-yok-sanma-2.md)

**Düzey:** başlangıç · **Konu:** [state temelleri](../../rehberler/veri-saklama/state-temelleri.md) · **Önceki:** [A9](../ilk-adimlar/hatirlama.md)

## Hatalı kod

```javascript
// Küçük süre iyidir
function sureKaydet(p, sn)
{
    var st = p.getStates();
    var rekor = st.getNumber("en_iyi_sure");

    if (sn < rekor)
    {
        st.setNumber("en_iyi_sure", sn);
        p.send("§6Yeni rekor: " + sn + " sn");
    }
    else
    {
        p.send("§7Rekorun: " + rekor + " sn");
    }
}
```

## Belirti

Kimse rekor kıramıyor. Yeni oyuncu 40 saniyede bitirince "Rekorun: 0 sn" görüyor; ne kadar hızlı olursa olsun değişmiyor.

## İpucu

Hiç oynamamış oyuncunun `en_iyi_sure` değeri kaç gelir? 40 ondan küçük mü?

## Neden

`getNumber`, anahtar yokken hata vermez, 0 döndürür. "Kayıt yok" ile "rekor 0 saniye" kodda aynı görünür. Hiçbir süre 0'dan küçük olmadığı için ilk kayıt hiçbir zaman yazılmaz.

Büyük değerin iyi olduğu skorlarda (puan, para) aynı kod kendiliğinden doğru çalışır. Hata yalnızca küçüğün iyi olduğu yerde ortaya çıkar.

## Düzeltilmiş

```javascript
function sureKaydet(p, sn)
{
    var st = p.getStates();
    var ilk = !st.has("en_iyi_sure");
    var rekor = st.getNumber("en_iyi_sure");

    if (ilk || sn < rekor)
    {
        st.setNumber("en_iyi_sure", sn);
        p.send("§6Yeni rekor: " + sn + " sn");
    }
    else
    {
        p.send("§7Rekorun: " + rekor + " sn");
    }
}
```
