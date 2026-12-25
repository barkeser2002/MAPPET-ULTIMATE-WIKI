# IMappetTrigger.clear

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int clear()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Scriptlerin bu tetiğe eklediği bütün adımları siler ve kaç adım silindiğini döndürür. Panelden eklenenler kalır.

## Örnek

```javascript
function main(c)
{
    var sayi = c.getServer().getSettings().getTrigger("player_login").clear();

    c.send(sayi + " adım silindi.");
}
```
