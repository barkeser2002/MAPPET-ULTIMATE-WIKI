# Örnek: Anket

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](anket-3.md) · [sonraki](anket-5.md)

## Kod (devam)

```javascript
function sonuc(c, a)
{
    var sayilar = a.secenek.map(function () { return 0; }), toplam = 0, hepsi = c.getServer().getAllPlayers(), st = c.getServer().getStates();

    for (var id in a.oy) { sayilar[a.oy[id]]++; toplam++; }

    var satirlar = ["§6[Anket bitti] §f" + a.soru].concat(a.secenek.map(function (s, i)
    {
        return "§e " + s + "§7: §f" + sayilar[i] + " oy §7(%" + (toplam ? Math.round(sayilar[i] * 100 / toplam) : 0) + ")";
    }));

    st.reset(KAYIT);
    st.setString(SONUC, JSON.stringify(satirlar));         // süre dolduğunda çevrimiçi olmayanlar !anket ile görür

    for (var i = 0; i < hepsi.size(); i++) satirlar.forEach(function (s) { hepsi.get(i).send(s); });
}
```

## Ayarlar

- `EN_COK_SECENEK`: bir ankette bulunabilecek seçenek sayısı.

## Nasıl çalışır

- Oylar oyuncunun UUID'siyle saklanır. Yeniden oy veren ikinci bir oy eklemez, eski oyunu değiştirir.
- Tıklanan satır oyuncunun ağzından `!oy 1` yazar, yani oy numarası her zaman oyuncudan gelir. `sayi` yalnız rakamı kabul eder, `oyVer` numarayı seçenek sayısıyla karşılaştırır.
- Anket sunucu state'inde durduğu için yeniden başlatmada kaybolmaz. Süre sunucu kapalıyken dolduysa sonuç açılışta hesaplanır ve `!anket` ile görülür.

## Geliştirme fikirleri

- Oy vermeyi [oynama süresi](oynama-suresi.md) en az bir saat olan oyunculara aç.
- Kazanan seçeneğe göre bir etkinlik başlat.

## İlgili sayfalar

- [Sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)
- [JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md)
