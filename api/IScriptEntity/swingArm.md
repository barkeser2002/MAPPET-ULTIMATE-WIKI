# IScriptEntity.swingArm

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void swingArm()
void swingArm(int arm)
```

Kol sallama animasyonu oynatır. `arm`: 0 ana el, 1 yan el. Yetenek kullanımında görsel geri bildirim sağlar.

## Örnek

```javascript
function main(c)
{
    c.getSubject().swingArm();
}
```
