# IScriptEntity.addEntityPatrol

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addEntityPatrol(double x, double y, double z, double speed, boolean shouldCirculate, String executeCommandOnArrival)
```

Yaratığa devriye noktası ekler; her çağrı yeni bir nokta koyar.

- `speed`: hız çarpanı (1 olağan); yalnızca ilk eklenen noktada verilen değer geçerlidir
- `shouldCirculate`: noktalar bitince başa dönsün mü
- `executeCommandOnArrival`: varınca çalışacak komut. Bu sürümde bir noktaya varınca o noktanın değil, sıradaki noktanın komutu çalışır

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();

    if (!e || e.isPlayer()) return;

    e.addEntityPatrol(440, 64, 640, 1, true, "");
    e.addEntityPatrol(450, 64, 640, 1, true, "");
}
```
