# Örnek: Yasak bölge

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](yasak-bolge-2.md)

Karakol cephaneliği ya da ameliyathane gibi yerlere yalnız belirli mesleklerin girmesini sağlar. İzinsiz giren uyarı görür ve çıkışa doğru itilir. Üç saniye içeride kalırsa çıkış noktasına ışınlanır. Yetkili ve izleyici modundaki oyuncu her yere girer.

## Kurulum

1. `yasak-bolge` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `BOLGELER` listesine kendi bölgelerini yaz. Örnekteki koordinatlar uydurmadır.
3. `server_tick` tetikleyicisine script bloğu ekle: script `yasak-bolge`, fonksiyon `main`, `Frequency` 10.

Denemek için `/mp state set <oyuncu> rp_yetkili 0` ile yetkini kapat ve bölgeye gir. İçeri girebilmek için `/mp state set <oyuncu> rp_meslek polis` yaz.

## Kod

İndir: [yasak-bolge.js](../../raw/ornekler/sunucu-rp/yasak-bolge.js)

```javascript
// yasak-bolge.js: izinsiz gireni uyarır, geri iter, ısrar ederse çıkışa bırakır
// Tetikleyici: server_tick (Frequency 10) -> main

// izin: bu state değerlerinden biri tutarsa oyuncu girebilir
var BOLGELER = [
    { ad: "Karakol cephaneliği", boyut: 0, x1: 200, y1: 60, z1: 50, x2: 212, y2: 70, z2: 60,
      izin: { rp_meslek: ["polis"] }, cikis: [198, 64, 55] },
    { ad: "Ameliyathane", boyut: 0, x1: -80, y1: 60, z1: 20, x2: -70, y2: 68, z2: 30,
      izin: { rp_meslek: ["doktor"] }, cikis: [-68, 64, 25] }
];

var ISRAR = 6;                     // bu kadar uyarıdan sonra (yarım saniyede bir) çıkışa ışınla

function izinli(p, b)
{
    var st = p.getStates();

    if (st.getNumber("rp_yetkili") === 1 || p.getGameMode() === 3) return true;

    for (var anahtar in b.izin)
    {
        if (b.izin[anahtar].indexOf(String(st.getString(anahtar))) >= 0) return true;
    }

    return false;
}
```
