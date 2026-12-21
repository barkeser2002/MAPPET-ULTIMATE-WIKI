# Rehber: Arka plansız tuval

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

`background(false)` arka plan panelini kaldırır; `closable(false)` ise oyuncunun Esc ile kapatmasını engeller. Ekran yine bir GUI olduğu için açıkken oyuncu yürüyemez; bu yüzden kalıcı bir HUD değildir.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !p.hasAthenaUI()) return;

    var ui = mappet.createAthenaUI().id("hud").background(false).closable(false).size(320, 240);

    ui.rect(4, 4, 90, 14).color("#99000000");
    ui.label("can", "Can: 20", 8, 7);
    p.openAthenaUI(ui);
    // kapatmak için: p.closeAthenaUI();
}
```

Nasıl çalışır:

- `closable(false)` iken ekranı yalnızca script kapatabilir. Script kapatmayı unutursa oyuncu ekranı kapatamaz; bu yüzden çıkış yolunu her zaman yaz.
- `rect` varsayılan panel rengiyle çizilir; `#AARRGGBB` ile yarı saydam siyah verilebilir.
- Yürürken görünen gösterge için Mappet'in [Kalıcı HUD](../arayuz/hud.md) yöntemlerini kullan.
