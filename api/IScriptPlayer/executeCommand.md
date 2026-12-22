# IScriptPlayer.executeCommand

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void executeCommand(String command)
```

Komutu oyuncu yazmış gibi çalıştırır; oyuncunun kendi yetkisi geçerlidir. Yetki gereken komut için `c.executeCommand` kullan.

## Örnek

```javascript
function main(c)
{
    c.getSubject().executeCommand("/help");
}
```
