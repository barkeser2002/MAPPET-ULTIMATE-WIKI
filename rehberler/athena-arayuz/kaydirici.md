# Rehber: Kaydırıcı ile ayar

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Kaydırıcının değeri sürüklenirken sık, bırakılınca bir kez handler'a gider. Handler her olayda çağrıldığı için önce `kind` ile süz.

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler").id("ayar").size(240, 120).title("Ses");

    ui.slider("ses", 20, 50, 160, 0, 100, 50).step(5).text("Ses düzeyi");
    ui.label("bilgi", "Ses: 50", 20, 80);
    c.getSubject().openAthenaUI(ui);
}

function handler(c)
{
    if (String(c.getValue("kind")) !== "slider") return;

    var v = Math.round(Number(c.getValue("value")));

    c.getSubject().getAthenaUI().text("bilgi", "Ses: " + v);
    c.getSubject().getStates().setNumber("ayar_ses", v);
}
```

Nasıl çalışır:

- `slider(kimlik, x, y, genişlik, min, max, değer)` kaydırıcıyı çizer. `step(5)` değeri 5'er adımla yuvarlar; `step(0)` aralıktaki her değeri verir.
- `text("Ses düzeyi")` kaydırıcının başlığını yazar; değer kaydırıcının sağında görünür.
- Sürükleme sırasında gelen olaylarda yalnızca yazıyı güncelle. Dosya ya da toplu state yazımı gibi ağır işi kısa bir zamanlayıcıya bırak.
