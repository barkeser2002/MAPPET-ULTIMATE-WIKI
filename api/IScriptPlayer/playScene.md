# IScriptPlayer.playScene

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void playScene(String sceneName)
```

Oyuncuya Aperture kamera sahnesi oynatır. Aperture modu yoksa bir şey olmaz.

## Örnek

```javascript
function main(c)
{
    c.getSubject().playScene("giris_sahnesi");
}
```
