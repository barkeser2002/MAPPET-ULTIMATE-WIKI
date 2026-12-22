# INBTCompound.dumpJSON

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String dumpJSON()
```

Veriyi JSON metnine çevirir; `JSON.parse` ile JavaScript nesnesi elde edilir. Tür harfleri (`5b`, `1.0f`) atılır, `0b` ve `1b` değerleri `false` ve `true` olur.

Metin değerlerinde `:` geçen veride (`minecraft:stone` gibi) sonuç geçersiz JSON olur ve `JSON.parse` hata verir; eşya ve varlık verisinde bunun yerine `getString`, `getInt` gibi yöntemlerle oku.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound('{ad:"Kule",kat:3}');
    var nesne = JSON.parse(veri.dumpJSON());

    c.getSubject().send(nesne.ad + ", " + nesne.kat + " kat");
}
```
