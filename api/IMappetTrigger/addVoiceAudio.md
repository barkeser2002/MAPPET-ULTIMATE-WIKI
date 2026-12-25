# IMappetTrigger.addVoiceAudio

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addVoiceAudio(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Mappet'in kendi ses motoruyla ses çalan adım ekler.

- `sound` (zorunlu): ses panelindeki ses, link ya da dosya
- `target`: `"global"` (varsayılan) ya da `"player"`
- `loop`: `true` ise ses bitince baştan başlar

## Örnek

```javascript
function main(c)
{
    c.getServer().getSettings().getTrigger("player_login").addVoiceAudio({
        key: "giris_muzigi",
        sound: "giris_muzigi",
        target: "player"
    });
}
```
