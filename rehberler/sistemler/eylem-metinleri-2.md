# Rehber: Eylem metinleri: girdiyi yönlendirme

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](eylem-metinleri.md) · [sonraki](eylem-metinleri-3.md)

```javascript
var son = String(uc.getLast() || "");

if (son.indexOf("nav_") === 0) { st.sekme = son.substring(4); }
else if (son.indexOf("a_") === 0) { eylemUygula(c, p, st, veri, son.substring(2), ctx); }
```

Uygulama listesi: sekmeler ya da uygulamalar bir dizide tanımlanır; menü, simgeler ve başlık bu diziden üretilir.

```javascript
var UYGULAMALAR = [
    { id: "posta", ad: "Posta", renk: 0x4fc3f7 },
    { id: "dosya", ad: "Dosyalar", renk: 0xffb74d },
    { id: "ayar", ad: "Ayarlar", renk: 0x90a4ae }
];

function uygulama(id)
{
    for (var i = 0; i < UYGULAMALAR.length; i++) if (UYGULAMALAR[i].id === id) return UYGULAMALAR[i];

    return null;
}
```

İçerik çizimi de aynı adla dallanır: `if (st.app === "posta") postaCiz(g, st, veri);`.

Sayfalama her listede aynı olduğu için tek yardımcıya iner:

```javascript
function sayfaYon(v, yon, max)
{
    var n = (v || 0) + (yon === "+" ? 1 : -1);

    return Math.max(0, Math.min(max === undefined ? 999 : max, n));
}

// eylem içinde
if (tur === "posta_sayfa") { st.psayfa = sayfaYon(st.psayfa, arg, sonSayfa); kat(ctx, "app"); return; }
```

Açılır pencere ve onay kutusu: durumda tek bir alan (`st.ovl`) hangi üst katmanın açık olduğunu tutar; onay kutusunun ayrıntıları `st.modal` nesnesindedir. Üst katman açıkken alttaki panel tıklamaları yok sayılır ve pencerenin dışına tıklamak onu kapatır, bkz. [bölge tablosu](bolge-tablosu.md).

```javascript
// silmeden önce onay iste
st.modal = { tur: "sil", hedef: arg, soru: "Bu posta silinsin mi?" };
st.ovl = "modal";
kat(ctx, "ovl");

// "modal_ok" eyleminde
if (st.modal.tur === "sil") postaSil(p, veri, st.modal.hedef);

st.modal = null;
st.ovl = "";
```
