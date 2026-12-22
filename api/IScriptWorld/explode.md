# IScriptWorld.explode

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void explode(double x, double y, double z, float distance)
void explode(double x, double y, double z, float distance, boolean blazeGround, boolean destroyTerrain)
void explode(IScriptEntity exploder, double x, double y, double z, float distance, boolean blazeGround, boolean destroyTerrain)
```

Patlama oluşturur.

- `exploder`: patlamadan hasar almayacak varlık (isteğe bağlı)
- `distance`: güç; TNT 4'tür
- `blazeGround`: ateş bıraksın mı; `destroyTerrain`: blokları kırsın mı

Dört parametreli biçim blokları **kırar**. Yalnızca hasar istiyorsan son parametreyi `false` ver.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();

    c.getWorld().explode(s, pos.x, pos.y, pos.z, 4, false, false);
}
```

Ayrıca bak: [Patlama ve yıldırım](../../rehberler/efektler/patlama-ve-yildirim.md) · [IScriptEntity](../IScriptEntity/index.md)
