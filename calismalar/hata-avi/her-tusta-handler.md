# Hata avı H8: Yazarken gönderilen mesaj

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](her-tusta-handler-2.md)

**Düzey:** başlangıç · **Konu:** [ilk menü](../../rehberler/arayuz/ilk-menu.md), [bileşenler](../../rehberler/arayuz/bilesenler.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();

    ui.textbox("", 80).id("metin").rx(0.5, -90).ry(0.5, -20).wh(180, 20);
    ui.button("Duyur").id("gonder").rx(0.5, -90).ry(0.5, 6).wh(180, 20);
    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var metin = String(p.getUIContext().getData().getString("metin"));

    if (metin.length > 0) c.send("§6[Duyuru] §f" + metin);
}
```

## Belirti

Oyuncu kutuya "Merhaba" yazarken sohbete beş duyuru düşüyor: "M", "Me", "Mer", "Merh", ... Butona basınca bir tane daha geliyor. Menü ESC ile kapatılınca bazen hata çıkıyor.

## İpucu

`handler` ne zaman çağrılır? Yalnızca butona basılınca mı?

## Neden

`handler`, menüdeki herhangi bir bileşenin değeri değiştiğinde çağrılır. Yazı kutusunda bu her tuş demektir. Menü kapanırken de bir kez çağrılır. Kod hangi bileşenin tetiklediğine bakmadığı için her çağrıda duyuru yapıyor.

Kapanıştaki hata ayrı bir eksik: kapanış çağrısında bağlamın kapalı olup olmadığı sınanmıyor.
