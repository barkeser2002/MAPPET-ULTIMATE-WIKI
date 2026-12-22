# Örnek: Parkur sayacı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](parkur-sayaci.md) · [sonraki](parkur-sayaci-3.md)

## Kod

```javascript
// PARKUR SAYACI - Kontrol noktalı, düşünce geri getiren, en iyi süreyi ve sıralamayı tutan parkur.
// Kurulum: main -> başlangıçtaki basınç plakası, bölge ya da tuş. birak ve siralama -> isteğe bağlı tuşlar.
// Koordinat almak için noktaların üstünde dur ve yerYaz fonksiyonunu çalıştır.

var KONTROL = [[10, 66, 0], [20, 70, 5]];    // sırayla geçilecek noktalar (bastığın blok değil, ayağının yeri)
var BITIS = [30, 74, 5];
var DUSUS_Y = 58;                            // bunun altına düşen son noktaya döner
var YARICAP = 1.6;                           // noktaya ne kadar yaklaşmak yeter
var UZAK = 40;                               // son noktadan bu kadar uzaklaşan koşuyu bırakmış sayılır; noktaların arası bundan kısa olsun
var ARALIK = 2;                              // denetim aralığı (tick)

function oku(ad)
{
    var ham = mappet.get("parkur." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("parkur." + ad, s ? JSON.stringify(s) : null); }

function sureYaz(ms)
{
    var sn = Math.floor(ms / 1000), salise = Math.floor(ms % 1000 / 10);

    return Math.floor(sn / 60) + ":" + (sn % 60 < 10 ? "0" : "") + (sn % 60) + "." + (salise < 10 ? "0" : "") + salise;
}
```
