# IScriptPlayer.send

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void send(String message)
```

Yalnızca bu oyuncunun sohbetine mesaj yazar. Renk için `§` kodları kullanılır. Herkese göndermek için `c.send`.

## Örnek

```javascript
function main(c)
{
    c.getSubject().send("§aKayıt tamam! §7(1/3)");
}
```

Ayrıca bak: [Renk kodları](../../kopya-kagidi/renk-kodlari.md)
