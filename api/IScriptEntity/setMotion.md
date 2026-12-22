# IScriptEntity.setMotion

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setMotion(double x, double y, double z)
```

Varlığın hızını değiştirir. `y` için 0.4 yaklaşık bir zıplama, 1.0 belirgin bir fırlatmadır. Oyuncuda her eksen en çok 3.9 olabilir.

## Örnek

```javascript
function main(c)
{
    // Baktığı yöne atılma
    var s = c.getSubject();
    var bak = s.getLook();

    s.setMotion(bak.x * 1.5, 0.4, bak.z * 1.5);
}
```

Ayrıca bak: [Atılma ve fırlatma](../../rehberler/hareket/atilma-ve-firlatma.md)
