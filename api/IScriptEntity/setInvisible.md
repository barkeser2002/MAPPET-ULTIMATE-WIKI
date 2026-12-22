# IScriptEntity.setInvisible

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setInvisible(boolean invisible)
```

Varlığı görünmez yapar ya da görünür kılar. Zırh ve eldeki eşya görünmeye devam eder.

Bir iksir etkisi başlayınca ya da bitince sıfırlanır; kalıcı görünmezlik için `invisibility` etkisi ver.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.setInvisible(true);
    c.scheduleScript(100, function (c) { c.getSubject().setInvisible(false); });
}
```
