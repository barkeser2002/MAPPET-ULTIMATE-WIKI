# IScriptEvent.cancel

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void cancel()
```

Olayı iptal eder; olayın normal sonucu gerçekleşmez. Örneğin sohbet tetikleyicisinde mesaj sohbete düşmez, hasar tetikleyicisinde hasar işlenmez.

Yalnızca iptal edilebilen tetikleyicilerde etkisi vardır.

## Örnek

```javascript
function main(c)
{
    // Sohbet tetikleyicisi: "!" ile başlayan mesajı gizle
    var mesaj = String(c.getValue("message"));

    if (mesaj.indexOf("!") === 0)
    {
        c.cancel();
        c.getSubject().send("Komut alındı: " + mesaj.substring(1));
    }
}
```
