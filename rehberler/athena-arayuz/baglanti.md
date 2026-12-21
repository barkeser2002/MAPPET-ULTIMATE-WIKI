# Rehber: Bağlantı kodları

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

`link` öğesi altı çizili yazı çizer. Tıklanınca verdiğin kod oyuncunun sohbetine yazılır; `/` ile başlıyorsa komut olarak çalışır.

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI(c, "handler").id("yardim");

    ui.link("kurallar", "Kuralları göster", "/kurallar", 10, 20);
    ui.link("spawn", "Spawn'a dön", "/spawn", 10, 36).color("amber");
    c.getSubject().openAthenaUI(ui);
}
```

Nasıl çalışır:

- Kod oyuncunun kendi yetkisiyle çalışır. Yetki gerektiren işi bağlantı koduna değil, handler'da `c.getValue("id")` kontrolüne bağla.
- Handler'a ayrıca `link` olayı gelir: `c.getValue("kind") == "link"`. Yalnızca komut göndermek için handler yazmak gerekmez.
- Bağlantının metni `link(kimlik, yazı, kod, x, y)` içindeki ikinci argümandır; `color` ile rengi değişir.
