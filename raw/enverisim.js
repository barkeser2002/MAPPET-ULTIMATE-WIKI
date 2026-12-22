function main(c) {
    var attacker = c.getSubject(); // Vuran oyuncu
    var victim = c.getObject();    // Vurulan oyuncu

    // Bazı sürümlerde subject/object yer değişebilir,
    // bu yüzden ikisinin de oyuncu olduğunu kontrol ediyoruz
    if (!attacker || !victim) return;
    if (!attacker.isPlayer() || !victim.isPlayer()) return;
    if (attacker.isSame(victim)) return;

    openInvSee(c, attacker, victim);
}

function openInvSee(c, viewer, target) {
    var inv = target.getInventory();
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§e" + target.getName() + " §7- Envanter (Salt Okunur)")
        .rx(0.5).y(12).anchor(0.5, 0);

    var grid = ui.grid(2);
    grid.getCurrent().items(9).width(18).rxy(0.5, 0.5).wh(180, 160).anchor(0.5);

    for (var i = 0; i < inv.size(); i++) {
        var stack = inv.getStack(i);
        var slot = grid.item(stack).wh(16, 16);
        slot.enabled(false); // Oyuncu eşyayı alamaz/değiştiremez
    }

    var close = ui.icon("close").id("close_btn");
    close.rx(1, -25).y(8).wh(20, 20);

    viewer.openUI(ui);
}

function handler(c) {
    var uiContext = c.getSubject().getUIContext();

    if (uiContext.getLast() === "close_btn") {
        c.getSubject().closeUI();
    }
}