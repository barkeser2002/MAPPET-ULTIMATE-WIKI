# Örnek: Topluluk görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](topluluk-gorevi-3.md)

## Kod (devamı)

```javascript
function siralama(st, on)
{
    var it = st.keys().iterator(), sonuc = [];

    while (it.hasNext())
    {
        var k = String(it.next());

        if (k.indexOf(on) === 0) sonuc.push({ ad: k.substring(on.length), adet: st.getNumber(k) });
    }

    sonuc.sort(function (a, b) { return b.adet - a.adet; });

    return sonuc;
}

function cubuk(toplam)
{
    var dolu = Math.floor(20 * toplam / HEDEF), s = "§6";

    for (var i = 0; i < 20; i++) s += (i === dolu ? "§8" : "") + "|";

    return s;
}
```

## Ayarlar

- `PROJE`: state öneki. Yeni proje için değiştir, sayaç sıfırdan başlar.
- `ESYA`, `ESYA_ADI`, `HEDEF`, `EN_AZ_KATKI`, `ODUL`.
- `BITIS_KOMUTLARI`: hedef dolunca bir kez çalışır. Örnek koordinatları kendi haritana göre değiştir.

## Nasıl çalışır, nelere dikkat

- Toplam ve katkılar sunucu state'indedir (`c.getServer().getStates()`); oyuncu çıkınca ya da sunucu kapanınca kaybolmaz.
- `clone` komutu iki alan da yüklü değilse çalışmaz. Çalışmayan komut son bağışı yapana yazılır, elle yinele.

## Geliştirme fikirleri

- Hedefi %25, %50, %75'te duyur.
- Birden çok malzeme iste.

## İlgili sayfalar

[sıralama tablosu çalışması](../../calismalar/orta/siralama-tablosu.md) · [komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md) · [eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md)
