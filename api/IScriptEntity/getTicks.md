# IScriptEntity.getTicks

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getTicks()
```

Varlığın yüklendiğinden beri geçen tick sayısını döndürür; oyuncu yeniden girince ya da chunk yeniden yüklenince 0'dan başlar. Döngü içinde "her N tick'te bir" işi için kullanılabilir.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    if (s.getTicks() % 20 === 0) s.sendActionBar("Bir saniye daha geçti");
}
```
