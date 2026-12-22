# IScriptFactory.format

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String format(String format, Object... args)
```

Java'nın `String.format` kurallarıyla metin üretir: `%s` metin, `%d` tam sayı, `%.1f` tek ondalık.

Tür uymazsa hata oluşur: `%d` yalnızca tam sayı, `%.1f` yalnızca ondalık sayı kabul eder. `5` tam sayı, `5.5` ve `Math.floor(5.5)` ondalık sayılır. Emin değilsen `%s` ile `Number(sayi).toFixed(1)` ver.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.send(mappet.format("%s: %.1f can", s.getName(), s.getHp()));
}
```
