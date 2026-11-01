# MercanRey2.js — decisionSentence() (satır 576)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function decisionSentence(state)
{
    if (state.tags.indexOf("spine") >= 0) return "Once baglar, sonra yer degistirme veya parcalama penceresi arar.";
    if (state.tags.indexOf("circle") >= 0) return "Daireyi kurup cikisi kapatir, patlama/kill penceresi bekler.";
    if (state.tags.indexOf("dimension") >= 0) return "Hedefi saha disina, boyut/evren kurali olan yere cekmeye calisir.";
    if (state.tags.indexOf("gm3") >= 0) return "Zor durumda gm3/yok olma ile aciyi sifirlar.";
    if (state.tags.indexOf("mind") >= 0) return "Once zihni okur, sonra karar mekanizmasini bozar.";
    if (state.tags.indexOf("digital") >= 0) return "Playerdata veya sistem acigindan vurur.";
    if (state.flyingSamples > 0) return "Dikey aci kullanir ama hava savasi kuralini gozetmek gerekir.";

    return "Rakibin ilk hamlesini bekler, sonra en zayif kurala kayar.";
}
```
