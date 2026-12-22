# IScriptEvent.getFunction

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getFunction()
```

Çalışan fonksiyonun adını döndürür (çoğunlukla `main`). Tetikleyicide fonksiyon alanı boş bırakıldıysa `main` çalışır ama sonuç boş metindir.

## Örnek

```javascript
function main(c)
{
    print(c.getScript() + " / " + c.getFunction());
}
```
