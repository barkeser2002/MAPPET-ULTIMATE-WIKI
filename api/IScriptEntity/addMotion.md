# IScriptEntity.addMotion

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addMotion(double x, double y, double z)
```

Varlığın sunucudaki hızına ekler.

Oyuncuda sunucu yürüyüş hızını bilmez; çıkan toplam, oyuncunun o anki hızının yerine geçer. Koşan oyuncunun yatay hızı `addMotion(0, 0.6, 0)` ile de kesilir; korumak için yatay hızı bakış yönünden hesaplayıp `setMotion` ile ver.

## Örnek

```javascript
function main(c)
{
    c.getSubject().addMotion(0, 0.6, 0);
}
```
