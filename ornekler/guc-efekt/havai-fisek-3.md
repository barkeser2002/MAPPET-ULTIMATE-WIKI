# Örnek: Parçacık havai fişeği

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](havai-fisek-2.md)

```javascript
function tekHalka(adet)
{
    var liste = [];

    for (var i = 0; i < adet; i++)
    {
        var a = i / adet * Math.PI * 2;

        liste.push([Math.cos(a), 0, Math.sin(a)]);
    }

    return liste;
}

function ciftHalka(adet)
{
    var yatay = tekHalka(Math.floor(adet / 2));

    return yatay.concat(yatay.map(function (n) { return [n[0], n[2], 0]; }));
}

function rastgele(dizi)
{
    return dizi[Math.floor(Math.random() * dizi.length)];
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `fx`, `toz`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Biçimler yarıçapı 1 olan nokta listeleridir. `acil` onları her karede büyüterek çizer; yeni biçim eklemek için nokta listesi üreten bir işlev yazıp `BICIMLER` dizisine eklemek yeter.
- `1 - (1 - t)²` eğrisi patlamayı hızlı başlatıp yavaşlatır, gerçek fişek gibi görünür.
- Altın açı (2.39996 radyan) küre yüzeyine noktaları kümelenmeden dağıtır.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Kalp ya da yıldız biçimi ekle: noktaları [parçacık yazısı](parcacik-yazi.md) örneğindeki gibi bir düzleme diz.
- `player_login` tetikleyicisine bağla, sunucuya ilk giren oyuncuyu fişekle karşıla.
- `CustomData` ile renk ve biçim seçtir: `{renk:2,bicim:0}`.

## İlgili sayfalar

- [Parçacık şekilleri](../../teknikler/parcacik-sekilleri.md)
- [Renkli toz](../../teknikler/renkli-toz.md)
- [Gökkuşağı ve renk geçişi](../../rehberler/efektler/gokkusagi-renk.md)
