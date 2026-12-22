# Rehber: Tuş rehberi ve basılı tuş

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Oyuncuya hareket tuşlarını gösteren küçük bir rehber. Tuşlar `key` ile çizilir; `value` ile basılı görünüme geçer. Tuş adları için [kopya kâğıdı](../../kopya-kagidi/athena-ui-3.md).

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI().id("tuslar").size(200, 90).background(true);

    ui.key("W", 91, 10).id("k_w");
    ui.key("A", 71, 30).id("k_a");
    ui.key("S", 91, 30).id("k_s");
    ui.key("D", 111, 30).id("k_d");
    ui.key("shift", 10, 30).wh(40, 18).id("k_shift");
    ui.key("space", 50, 55).wh(100, 18).id("k_space");
    ui.text("Hareket tuşları", 100, 78).align("center").color("dim").scale(0.75);
    c.getSubject().openAthenaUI(ui);
    c.scheduleScript("yak", 20);
}

// 1 saniye sonra boşluk tuşunu yakar:
function yak(c)
{
    var ui = c.getSubject().getAthenaUI();

    if (ui && !ui.isClosed()) ui.value("k_space", 1);
}
```

Nasıl çalışır:

- Bu ekranda tıklanacak öğe yoktur, bu yüzden `createAthenaUI()` handler'sız kurulmuştur.
- `value(1)` tuşu yakar, `value(0)` söndürür. Başta yanık çizmek için builder'da `.value(1)` kullanılır.
- Tuş varsayılan 18 x 18 çizilir; boyu `wh` ile değişir.
- Bu bir gösterimdir, basılan tuşu izlemez: ekran açıkken Mappet'in tuş tetikleyicileri çalışmaz. Tuşları `scheduleScript` ile zamanlayarak ya da bir düğmenin olayında yak.
