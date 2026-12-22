# Örnek: Bölge koruma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](bolge-koruma-4.md) · [sonraki](bolge-koruma-6.md)

## Kod (devam)

```javascript
function kaydet(c, p, ad)
{
    var a = koseOku(p, 1), b = koseOku(p, 2), hepsi = oku(c);

    if (!a || !b || a[3] !== b[3]) { p.send("§cÖnce aynı dünyada iki köşe seç: §f!bolge 1 §cve §f!bolge 2"); return; }
    if (!/^[a-z0-9][a-z0-9_]{1,19}$/.test(String(ad || ""))) { p.send("§cAd harf ya da rakamla başlamalı; küçük harf (a-z), rakam ve alt çizgi, 2-20 karakter."); return; }

    hepsi[ad] = {
        boyut: a[3], uyeler: hepsi.hasOwnProperty(ad) ? hepsi[ad].uyeler : [],
        x1: Math.min(a[0], b[0]), y1: Math.min(a[1], b[1]), z1: Math.min(a[2], b[2]),
        x2: Math.max(a[0], b[0]), y2: Math.max(a[1], b[1]), z2: Math.max(a[2], b[2])
    };

    yaz(c, hepsi);
    p.send("§aBölge kaydedildi: " + ad);
}

function duzenle(c, p, is, ad, oyuncu)
{
    var hepsi = oku(c);

    if (!hepsi.hasOwnProperty(ad)) { p.send("§cBöyle bir bölge yok."); return; }

    if (is === "sil") delete hepsi[ad];
    else
    {
        if (!oyuncu) { p.send("§cOyuncu adı yaz."); return; }

        var uyeler = hepsi[ad].uyeler.filter(function (u) { return u !== oyuncu; });

        if (is === "uye") uyeler.push(oyuncu);

        hepsi[ad].uyeler = uyeler;
    }

    yaz(c, hepsi);
    p.send("§aTamam: " + ad);
}
```

## Ayarlar

- `KILITLI`: yabancının sağ tıklayamayacağı blokların adları. Kapılar herkese açık kalsın istersen `door` ve `fence_gate` parçalarını sil.
- `KAYIT`: bölgelerin tutulduğu sunucu state'i.

## Nasıl çalışır

- Köşe, ayağının durduğu bloktur ve bölgeye dahildir. Zemin de korunsun istersen alt köşeyi zeminden aşağıda seç.
- Aynı adla yeniden kaydetmek sınırları değiştirir, üyeleri korur.
