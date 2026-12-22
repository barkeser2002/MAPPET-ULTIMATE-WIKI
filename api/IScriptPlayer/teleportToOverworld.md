# IScriptPlayer.teleportToOverworld

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean teleportToOverworld()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Oyuncuyu normal dünyanın (boyut 0) doğma noktasına ışınlar. Oyuncunun kendi yatağına götürmez. Dönüş noktası kaydetmez, varsa silmez.

## Örnek

```javascript
function main(c)
{
    c.getSubject().teleportToOverworld();
}
```
