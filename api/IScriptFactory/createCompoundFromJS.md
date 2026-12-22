# IScriptFactory.createCompoundFromJS

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound createCompoundFromJS(Object jsObject)
```

JavaScript nesnesini NBT bileşiğine çevirir.

- Doğrudan yazılan tam sayılar `int`, ondalıklılar ve `Math.floor(...)` gibi hesap sonuçları `double`, `true`/`false` ise `byte` olur; belirli bir tür isteyen yerlerde NBT metni kullan.
- NBT listesi tek tür tutar; karışık türlü dizide yalnızca ilk öğenin türü korunur.

## Örnek

```javascript
function main(c)
{
    var nbt = mappet.createCompoundFromJS({ ad: "Kule", katlar: [1, 2, 3], konum: { x: 10.5, z: -4.5 } });

    c.getSubject().send(nbt.stringify());
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
