# Rehber: Java koleksiyonları: scriptler arası ortak tablo

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](java-koleksiyonlari.md)

```javascript
var it = sahipler.keySet().iterator();

while (it.hasNext())
{
    var k = String(it.next());
    var v = sahipler.get(k);

    // ...
}
```

Gezerken tablodan silme hata verir. Silinecek anahtarları önce bir diziye topla, döngü bitince sil.

Mappet state'lerinin anahtarları da aynı şekilde gezilir (`states.keys().iterator()`); belirli önekle başlayan kayıtları bulmak için kullanılır:

```javascript
var it = server.getStates().keys().iterator();
var bulunan = [];

while (it.hasNext())
{
    var k = String(it.next());

    if (k.indexOf("iz_bekleyen.") === 0) bulunan.push(k);
}
```

Dikkat edilecekler:

- Tablodaki değerler kalıcı değildir; sunucu kapanınca gider. Kalıcı olması gerekenleri ayrıca state'e yaz.
- Anahtarları hep metin olarak kullan. Sayı anahtar bir yerde `5`, başka yerde `5.0` olarak gelebilir ve aynı kaydı bulamaz.
- `get` olmayan anahtar için `null` döndürür; `undefined` değil. Sınarken `!= null` kullan.
- Tabloya oyuncu ya da varlık nesnesi koyma. Oyuncu çıkınca nesne geçersizleşir ama tabloda kalır. Ad ya da kimlik sakla, gerektiğinde yeniden bul.

Kaynak scriptler: [`rekaell.js`](../../root-scripts/chroma_trail/index.md), [`zincirkanca.js`](../../root-scripts/zincirkanca/index.md), [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md)
