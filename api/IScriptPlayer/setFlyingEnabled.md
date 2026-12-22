# IScriptPlayer.setFlyingEnabled

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setFlyingEnabled(boolean enabled)
```

Hayatta kalma kipinde de çift zıplamayla uçmaya izin verir ya da izni kaldırır. İzin; çıkış, ölüm ve oyun kipi değişiminde silinir.

İzni kaldırmak o anda uçan oyuncuyu indirmez: yere değene kadar uçmayı sürdürür ve uçuşa kapalı sunucuda birkaç saniye sonra atılabilir. Hemen indirmek için `p.setGameMode(p.getGameMode())` çağır, ardından `setFallDistance(0)` ver.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setFlyingEnabled(true);
}
```

Ayrıca bak: [Hız ve uçuş](../../rehberler/hareket/hiz-ve-ucus.md)
