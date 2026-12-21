# Rehber: Yedek menü

[← Athena UI çizim ekranı](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yedek-menu-2.md)

Oyuncunun istemcisinde athena-ui yoksa tuval açılmaz. İki menüyü de hazırla; önce Athena'yı dene, olmazsa Mappet'in `createUI` menüsünü aç.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!p.hasAthenaUI() || !acAthena(c, p)) acMappet(c, p);
}

function acAthena(c, p)
{
    var ui = mappet.createAthenaUI(c, "athenaHandler").id("menu").title("Menü");

    ui.button("kapat", "Kapat", 110, 104, 100, 18);

    return p.openAthenaUI(ui);
}
```

Nasıl çalışır:

- `hasAthenaUI()` oyuncu sunucuya girdikten birkaç saniye sonra true olur; istemci kendini tanıtana kadar false döner.
- `openAthenaUI` `false` dönerse menü açılmamıştır; `acAthena` de false döner ve yedek devreye girer.
