# IScriptEntity.shootBBGunProjectile

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity shootBBGunProjectile(String gunPropsNBT)
```

Varlığın baktığı yöne Blockbuster silah mermisi atar. Blockbuster modu ister.

`gunPropsNBT` almak için: silahı oyunda ayarla, eline al, `/item_nbt false` yaz ve sonuçtaki `Gun:{...}` bölümünü `{Gun:{...}}` biçiminde, sarmalıyla birlikte kopyala.

## Örnek

```javascript
function main(c)
{
    c.getSubject().shootBBGunProjectile('{Gun:{Damage:4.0f,Gravity:0.0f,Projectile:{Name:"block",Block:"minecraft:stone"}}}');
}
```
