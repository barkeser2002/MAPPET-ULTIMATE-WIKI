# IAthenaUIBuilder.link

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement link(String id, String text, String code, int x, int y)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tıklanabilir yazı ekler. Tıklanınca `code` oyuncunun sohbetine yazılır; `/` ile başlıyorsa oyuncunun komutu olarak çalışır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.link("kurallar", "Kuralları göster", "/kurallar", 10, 20);
    c.getSubject().openAthenaUI(ui);
}
```

Ayrıca bak: [Bağlantı kodları](../../rehberler/athena-arayuz/baglanti.md) · [IAthenaUIElement](../IAthenaUIElement/index.md)
