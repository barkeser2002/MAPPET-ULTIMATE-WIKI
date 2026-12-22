# IScriptEvent.executeFunction

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Object executeFunction(String function)
Object executeFunction(String function, String data)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Mappet panelinde düğümlerle kurulmuş bir fonksiyonu (Functions) çalıştırır ve döndürdüğü değeri verir. Fonksiyon, scriptin öznesi, dünyası ve değerlerinin kopyasıyla çalışır.

- `function`: fonksiyonun kimliği
- `data`: fonksiyona gidecek ek değerler, `{ad:"Elma",adet:3}` biçiminde (SNBT). Yalnızca sayı ve metin geçer; bozuk yazılmışsa hata vermeden atlanır.

Fonksiyon değer döndürmezse ya da bu kimlikte fonksiyon yoksa `true` gelir; bu yüzden `true` tek başına başarı kanıtı değildir.

## Örnek

```javascript
// "indirim" fonksiyonu fiyat değerini alıp yeni fiyatı döndürür
function main(c)
{
    var fiyat = c.executeFunction("indirim", "{fiyat:100}");

    c.getSubject().send("İndirimli fiyat: " + fiyat);
}
```
