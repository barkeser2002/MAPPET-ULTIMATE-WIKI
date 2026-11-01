# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 28/38 · [önceki](transparentOwnerMorphNbt-27.md) · [sonraki](transparentOwnerMorphNbt-29.md)

```javascript
    var ui = mappet.createUI(c, "customBondHandler").background();

    ui.label("\u00a75\u00a7lBA\u011e MAN\u0130P\u00dcLASYONU")
        .rx(0.5).y(18).w(300).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);

    ui.label("\u00a77Hedef: \u00a7f" + target.getName())
        .rx(0.5).y(40).w(320).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xaaaabb);

    ui.textbox("", 1024).id("bond_message")
        .rx(0.5).y(66).wh(300, 22).anchorX(0.5)
        .tooltip("Hedefe Bag Manipulasyonu basligi altinda gidecek mesaj.");

    ui.button("\u00a7dMesaji Gonder").id("send")
        .rx(0.5).y(96).wh(138, 22).anchorX(0.5);

    ui.button("\u00a77Kapat").id("close")
        .rx(0.5).y(124).wh(138, 22).anchorX(0.5);

    ui.label("\u00a78Mesaj hedefe \u00a7fBag Manipulasyonu:\u00a78 basligi ile gider.")
        .rx(0.5).y(158).w(320).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x888899);

    ui.icon("close").id("x").rx(1, -26).y(6).wh(20, 20);

    owner.openUI(ui, true);
}

function sendCustomBondMessage(c, owner, message)
{
    var draft = loadCustomBondDraft();
    if (!draft || draft.targetName.length === 0)
    {
        owner.send(TAG + "\u00a7cOzel bag hedefi kayboldu. Komutu tekrar yaz.");
        return;
    }

    message = trim(message);
    if (message.length === 0)
    {
        owner.send(TAG + "\u00a7eBos bag mesaji gonderilmedi.");
        return;
    }

    var target = findPlayer(c, draft.targetName);
    if (!target)
    {
        owner.send(TAG + "\u00a7cHedef oyunda degil: \u00a7f" + draft.targetName);
        return;
    }

    target.send(BAR);
    target.send("\u00a75\u00a7lBa\u011f Manip\u00fclasyonu:");
```
