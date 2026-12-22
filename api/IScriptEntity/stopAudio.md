# IScriptEntity.stopAudio

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean stopAudio(String handle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

`playAudio` ya da `playStaticAudio` ile başlatılan sesi durdurur. Parametre, o çağrının döndürdüğü metindir. Ses biliniyorsa `true` döner.

## Örnek

```javascript
function main(c)
{
    var st = c.getSubject().getStates();

    c.getSubject().stopAudio(st.getString("motor_ses"));
    st.reset("motor_ses");
}
```

Ayrıca bak: [Yeni sürüm: ses çalma](../../yenilikler/script/ses-calma-3.md)
