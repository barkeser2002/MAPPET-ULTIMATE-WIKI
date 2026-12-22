# IScriptEntity.setDimension

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setDimension(int dimension)
```

Varlığı başka boyuta gönderir. Yalnızca 0 (dünya), -1 (Nether) ve 1 (End) kabul edilir; başka sayı hata verir.

Oyuncuda, hedef boyuttaki konumu ayarlamak için ardından `setPosition` çağır. Oyuncu dışındaki varlık hedef boyutta yeni bir varlık olarak oluşur; elindeki nesne eski, silinmiş varlıktır ve ardından yapılan çağrılar işlemez.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.setDimension(0);
    s.setPosition(0.5, 80, 0.5);
}
```
