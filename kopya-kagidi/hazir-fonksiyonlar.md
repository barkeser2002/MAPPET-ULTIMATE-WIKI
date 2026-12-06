# Kopya kâğıdı: Hazır küçük fonksiyonlar

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](hazir-fonksiyonlar-2.md)

Hemen her scriptte yeniden yazılan küçük işler. Hepsi ES5'tir ve birbirinden bağımsızdır (yalnızca `cubuk`, `sinirla` fonksiyonunu kullanır); gerekeni scriptinin başına kopyala. Birçok scriptte lazımsa ortak kütüphaneye koy: [çalışma İ1](../calismalar/ileri/enerji-sistemi.md).

## Sayı

```javascript
// Sayıyı alt ve üst sınırın arasına sıkıştırır
function sinirla(n, alt, ust)
{
    return Math.max(alt, Math.min(ust, n));
}

// alt ve ust dahil rastgele tam sayı
function rastgele(alt, ust)
{
    return alt + Math.floor(Math.random() * (ust - alt + 1));
}

// Diziden rastgele bir eleman
function sec(dizi)
{
    return dizi[Math.floor(Math.random() * dizi.length)];
}
```

## Yazı

```javascript
// 125000 milisaniye -> "2:05"
function sureYaz(ms)
{
    var sn = Math.max(0, Math.ceil(ms / 1000));
    var dk = Math.floor(sn / 60);

    sn = sn % 60;

    return dk + ":" + (sn < 10 ? "0" : "") + sn;
}

// 1234567.8 -> "1.234.567"
function binlik(n)
{
    return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// cubuk(0.6, 10) -> altısı yeşil, dördü gri on çizgi
function cubuk(oran, uzunluk)
{
    var dolu = Math.round(sinirla(oran, 0, 1) * uzunluk);

    return "§a" + new Array(dolu + 1).join("|") + "§8" + new Array(uzunluk - dolu + 1).join("|");
}
```
