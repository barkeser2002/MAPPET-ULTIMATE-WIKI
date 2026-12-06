# Hata avı H8: Yazarken gönderilen mesaj

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](her-tusta-handler.md)

## Düzeltilmiş

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;                  // kapanış çağrısı
    if (String(ctx.getLast()) !== "gonder") return;      // yalnızca buton

    var metin = String(ctx.getData().getString("metin")).trim();

    if (metin.length === 0) { p.sendActionBar("§cBoş duyuru gönderilmez."); return; }

    c.send("§6[Duyuru] §f" + metin);
    p.closeUI();
}
```

## Ders

- Her handler aynı üç satırla başlar: bağlamı al, kapalıysa çık, `getLast()` ile hangi bileşen olduğuna bak.
- Değeri her değişiklikte işlemek bazen istenen şeydir (canlı önizleme, karakter sayacı). O zaman da `getLast()` ile hangi bileşen olduğuna göre dallan.
- Sunucuya giden paket sayısını azaltmak için yazı kutusuna `updateDelay(100)` ver; her tuşta değil, yazma duraklayınca gönderir.
- Adım adım çözüm: [B7](../baslangic/ilk-menu.md).
