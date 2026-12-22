# IScriptPlayer.sendTitleDurations

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void sendTitleDurations(int fadeIn, int idle, int fadeOut)
```

Başlık sürelerini tick olarak ayarlar: belirme, bekleme, kaybolma. Olağan değerler 10, 70, 20'dir.

Ayar oyuncu oyunu kapatana kadar kalır; her başlıktan önce yeniden gönder.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.sendTitleDurations(0, 20, 5); // hızlı uyarı
    p.sendTitle("§cDİKKAT!");
}
```
