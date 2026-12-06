# Rehber: Rekor, sayaç ve istatistik

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](rekor-ve-sayac-2.md)

Rekor, oyuncunun state'inde tek bir sayıdır. Yalnızca daha yüksek skor geldiğinde yazılır:

```javascript
function commitHi(p, s)
{
    var st = p.getStates();

    if (s.sc > st.getNumber("g48.hi")) st.setNumber("g48.hi", s.sc);

    s.hi = Math.max(s.hi, s.sc);
}

// menü açılırken
var hi = Math.floor(p.getStates().getNumber("g48.hi"));
```

`commitHi` şu anlarda çağrılır: oyun bittiğinde, oyuncu yeni oyun başlattığında, menüye döndüğünde ve ekran kapandığında. Yalnızca oyun sonunda yazarsan, oyuncu yarıda çıkınca skoru kaybolur.

Oyun durumu [geçici bellekte](gecici-bellek.md), rekor state'te durur. Sunucu yeniden başlayınca yarım oyun silinir ama rekor kalır.

Olay sayma:

```javascript
var olum = p.getStates().add("hapis_olum", 1);    // artır ve yeni değeri al
var dakika = Math.min(10, olum);                  // her ölüm +1 dk, en çok 10
```

[`codemandeath.js`](../../root-scripts/codemandeath/index.md) her ölümde sayacı artırır ve hapis süresini bu sayıdan hesaplar.

Sunucu geneli sıralama için her oyuncunun rekorunu sunucu state'inde tek bir JSON nesnesinde tut:

```javascript
function siralamaYaz(c, ad, skor)
{
    var st = c.getServer().getStates();
    var tablo = {};

    try { tablo = JSON.parse(String(st.getString("arc_top"))) || {}; } catch (e) {}

    if (!(tablo[ad] >= skor)) tablo[ad] = skor;

    st.setString("arc_top", JSON.stringify(tablo));
}

function ilkBes(tablo)
{
    var liste = [];

    for (var ad in tablo) liste.push({ ad: ad, skor: tablo[ad] });

    liste.sort(function (a, b) { return b.skor - a.skor; });

    return liste.slice(0, 5);
}
```
