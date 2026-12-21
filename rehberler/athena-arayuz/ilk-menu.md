# Rehber: İlk Athena menüsü

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Menü iki fonksiyondan oluşur: önce istemciyi denetleyip tuvali açan `main`, sonra her etkileşimde çağrılan `handler`.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI 1.6.0 ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("menu").title("Menü");

    ui.label("durum", "Hazır", 160, 40).align("center").scale(1.5);
    ui.button("basla", "Başlat", 110, 80, 100, 18).primary();
    ui.button("kapat", "Kapat", 110, 104, 100, 18);
    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ui = p.getAthenaUI();
    var id = String(c.getValue("id"));

    if (id === "basla")
    {
        ui.text("durum", "Başladı!");
        ui.color("durum", "green");
    }
    else if (id === "kapat")
    {
        ui.close();
    }
}
```

Nasıl çalışır:

- Sonradan değişecek yazıya kimlik ver. `label` kimlikle kurulur; `text` öğesine de `.id()` verilirse o da güncellenebilir.
- `button(...).primary()` düğmeyi vurgulu (accent) çizer.
- Handler her olayda çağrılır; `id` kontrolüyle hangi düğmeye basıldığını ayır.
- `ui.close()` ekranı kapatır.
