# IScriptPlayer.sendSubtitle

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void sendSubtitle(String title)
```

Büyük yazının altına küçük yazı koyar. Tek başına görünmez; `sendTitle` da çağrılmalıdır (alt yazı yeterliyse başlığı boş gönder).

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.sendSubtitle("§eKapı açıldı");
    p.sendTitle("");
}
```
