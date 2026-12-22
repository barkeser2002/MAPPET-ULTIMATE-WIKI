# IScriptPlayer.playStaticSound

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void playStaticSound(String event, float volume, float pitch)
void playStaticSound(String event, String soundCategory, float volume, float pitch)
```

Oyun sesini konumsuz çalar: oyuncu ışınlansa bile kesilmez ve kısılmaz. Müzik ve arayüz sesi için uygundur.

## Örnek

```javascript
function main(c)
{
    c.getSubject().playStaticSound("minecraft:ui.toast.challenge_complete", 1, 1);
}
```

Ayrıca bak: [Ses çalma](../../rehberler/efektler/ses-calma.md)
