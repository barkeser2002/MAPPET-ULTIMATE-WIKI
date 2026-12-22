# IScriptEvent.getValue

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Object getValue(String key)
```

Verilen addaki olay değerini döndürür; yoksa `null`. Hangi tetikleyicinin hangi adı gönderdiği tetikleyiciye göre değişir.

## Örnek

```javascript
function main(c)
{
    // Sohbet tetikleyicisi yazılan metni "message" adıyla verir
    var mesaj = c.getValue("message");

    if (mesaj !== null) print("Yazılan: " + mesaj);
}
```

Ayrıca bak: [Tetikleyici değerleri](../../rehberler/esya-tetikleyici/tetikleyici-degerleri.md)
