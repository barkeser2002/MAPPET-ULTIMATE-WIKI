# Rehber: Bölge tablosu: tek tıklama alanıyla bütün panel

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](bolge-tablosu-2.md)

Yüzlerce düğmeyi ayrı bileşen olarak kurmak hem yavaştır hem de her yeniden çizimde hepsinin güncellenmesini gerektirir. [`codemanbilgisayar.js`](../../root-scripts/codemanbilgisayar/index.md) başka bir yol izler: bütün panel grafik katmanlarına çizilir, üstünde tek bir tıklama alanı durur ve hangi dikdörtgenin hangi eylem olduğu ayrı bir tabloda tutulur.

Çizerken bölge kaydetme: düğme çizen yardımcı aynı anda bölgeyi de tabloya ekler.

```javascript
function dugme(A, x, y, w, h, yazi, eylem)
{
    A.g.rect(x, y, w, h, 0xff2a2f3a);
    A.g.rect(x, y, w, h, 0x26ffffff).hoverOnly();     // yalnızca fare üstündeyken görünür
    A.g.text(yazi, x + 4, y + 4, 0xffffffff);
    A.hits.push([x, y, w, h, eylem]);
}
```

`hoverOnly()` parlamayı istemcide çözer; fare gezerken sunucuya hiçbir şey gitmez.

`A` o katmanın çizim bağlamıdır: grafik bileşeni ve o katmanda biriken bölgeler. Katman çizimi bitince bölgeler oyuncuya özel tabloya yazılır:

```javascript
mem.hit["app"] = A.hits;
mappet.set("panel.hit." + ad, JSON.stringify(mem));
```

Tıklamayı eşleme: tıklama konumu panel içi koordinata çevrilir ve bölgeler sondan başa doğru aranır (son çizilen en üsttedir).

```javascript
function eylemBul(st, mem, x, y)
{
    var sira = st.ovl ? ["ovl"] : ["ovl", "app", "ust"];

    for (var i = 0; i < sira.length; i++)
    {
        var a = mem.hit[sira[i]] || [];

        for (var j = a.length - 1; j >= 0; j--)
        {
            var h = a[j];

            if (x >= h[0] && y >= h[1] && x < h[0] + h[2] && y < h[1] + h[3]) return h[4];
        }
    }

    return "";
}
```
