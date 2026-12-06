# Rehber: Büyük veriyi saklama

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](buyuk-veri-2.md)

- Eski anahtar adlarını koru. Yeni sürüm aynı adları okur.
- Biçim değiştiyse yüklerken dönüştür: eksik alanlara varsayılan ver, eski alanı yenisine taşı ve bir kez yeni biçimde yaz.

```javascript
function kutuDuzelt(kutu)
{
    for (var i = 0; i < kutu.length; i++)
    {
        var m = kutu[i];

        if (m.okundu === undefined) m.okundu = false;      // yeni alan
        if (m.kimden === undefined && m.gonderen) { m.kimden = m.gonderen; delete m.gonderen; }
    }

    return kutu;
}
```

Dikkat edilecekler:

- Listelere üst sınır koy (kutu başına posta, dosya başına karakter). Sınırsız büyüyen kayıt hem state dosyasını şişirir hem her okumada ayrıştırma süresini uzatır.
- Aynı kaydı iki oyuncu aynı anda değiştirebiliyorsa (ortak pano, market stoğu) her işlemde yeniden oku, değiştir, hemen yaz. Bellekte uzun süre tutulan kopya diğerinin değişikliğini ezer.
- Çevrimdışı oyuncuya toplu işlem (herkesi sıfırla) için sayaç kullan. `codemanskilltree.js` sunucu state'indeki sayacı bir artırır; her oyuncunun state'inde kendi sayacı durur ve girişte küçük kalmışsa kaydı sıfırlanır. Yedek de sayaç değeriyle yazılır, eski sayaçlı yedek geri yüklenmez.

Kaynak scriptler: [`codemanbilgisayar.js`](../../root-scripts/codemanbilgisayar/index.md), [`codemandeath.js`](../../root-scripts/codemandeath/index.md), [`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md)
