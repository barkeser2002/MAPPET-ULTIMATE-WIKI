# Rehber: Yetenek ağacı

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](yetenek-agaci-2.md)

Yetenek ağacı üç parçadır: düğümlerin tanımı, oyuncunun ilerlemesi ve açılan düğümlerin oyuna etkisi.

Düğümler veri olarak tanımlanır. Her düğümün kimliği, adı, bedeli, ataları (ön koşul düğümleri) ve verdiği değerler vardır:

```javascript
var SKILLS = [], BYID = {}, EDGES = [];

function dugumEkle(n)
{
    SKILLS.push(n);
    BYID[n.id] = n;

    for (var i = 0; i < n.ata.length; i++) EDGES.push({ a: n.ata[i], b: n.id });
}

dugumEkle({ id: "kok", ad: "Uyanış", ata: [], mal: 0, can: 0, cev: 0, kuv: 0 });
dugumEkle({ id: "day1", ad: "Dayanıklılık I", ata: ["kok"], mal: 1, can: 2, cev: 0, kuv: 0 });
dugumEkle({ id: "day2", ad: "Dayanıklılık II", ata: ["day1"], mal: 2, can: 2, cev: 0, kuv: 0 });
dugumEkle({ id: "kuv1", ad: "Kuvvet I", ata: ["kok"], mal: 1, can: 0, cev: 0, kuv: 1 });
```

Üç yapı aynı veriden kurulur: sıralı liste (çizim için), kimlikten düğüme tablo (hızlı arama için) ve kenar listesi (düğümler arası çizgiler için). Düğümler çok ve düzenliyse elle yazılmaz; script her dal için bir satır listesi tutar ve döngüyle üretir, her kademe bir öncekine bağlanır.

Oyuncunun ilerlemesi iki değerdir: harcanmamış puan ve açık düğümlerin listesi. İkisi de oyuncunun state'inde durur.
