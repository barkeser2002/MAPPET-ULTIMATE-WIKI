# Rehber: Java koleksiyonları: scriptler arası ortak tablo

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](java-koleksiyonlari-2.md)

`mappet.set` ve `mappet.get` ile saklanan değerler bütün scriptlerden görülür. Basit değerler (sayı, metin, mantıksal) doğrudan saklanır; yapılı veri için iki yol var.

JSON metni: nesneyi metne çevirip sakla, okurken geri çevir. Güvenli ve basittir; her okuma ve yazmada bütün nesne çevrilir.

```javascript
mappet.set("oyun." + ad, JSON.stringify(durum));

var durum = JSON.parse(String(mappet.get("oyun." + ad)));
```

Java tablosu: bir `HashMap` üret, bir kez sakla, sonra hep aynı tabloyu kullan. Tek bir kaydı değiştirmek tablonun tamamını yeniden yazmayı gerektirmez.

```javascript
function tablo(anahtar)
{
    var m = mappet.get(anahtar);

    if (m === null || m === undefined)
    {
        var HashMap = Java.type("java.util.HashMap");

        m = new HashMap();
        mappet.set(anahtar, m);
    }

    return m;
}

var sahipler = tablo("iz_sahipler");

sahipler.put("0:10:64:-5", "OyuncuAdi");

if (sahipler.get("0:10:64:-5") != null) { /* dolu */ }

sahipler.remove("0:10:64:-5");
```

[`rekaell.js`](../../root-scripts/chroma_trail/index.md) hangi bloğun hangi oyuncunun izine ait olduğunu böyle tutar: binlerce kayıt olabilir ve her tick birkaçı eklenip silinir; JSON'a çevirmek çok pahalı olurdu.

Neden JavaScript nesnesi değil: `mappet.set` ile saklanan düz JavaScript nesnesi (`{}`) başka bir scriptten okunduğunda beklenmedik davranabilir, çünkü her script kendi ortamında çalışır. Java nesneleri ortamdan bağımsızdır. Aynı script içinde kalıyorsa ve script tekil ayarlıysa en üstte tanımlı bir JavaScript nesnesi de iş görür, bkz. [geçici bellek](../veri-saklama/gecici-bellek.md).

Tabloyu gezme:
