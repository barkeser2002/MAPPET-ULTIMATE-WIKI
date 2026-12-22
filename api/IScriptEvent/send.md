# IScriptEvent.send

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void send(String message)
```

Mesajı sunucudaki **bütün** oyunculara gönderir. Tek oyuncuya yazmak için `c.getSubject().send(...)` kullan.

## Örnek

```javascript
function main(c)
{
    c.send("§6[Duyuru] §f" + c.getSubject().getName() + " etkinliği başlattı!");
}
```
