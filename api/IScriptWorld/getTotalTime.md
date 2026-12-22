# IScriptWorld.getTotalTime

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
long getTotalTime()
```

Dünyanın toplam yaşını tick olarak döndürür. `setTime` bunu değiştirmez; bekleme süresi hesaplamak için `getTime`'dan güvenlidir.

## Örnek

```javascript
function main(c)
{
    var st = c.getSubject().getStates();
    var simdi = c.getWorld().getTotalTime();

    if (simdi < st.getNumber("sonraki")) return;

    st.setNumber("sonraki", simdi + 100); // 5 saniye
    c.getSubject().send("Yetenek kullanıldı!");
}
```

Ayrıca bak: [Bekleme süresi](../../rehberler/zamanlama/index.md)
