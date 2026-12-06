var BAG = {
    key: "codeman_yedek_envanter_v1",
    width: 322,
    height: 254,
    slot: 32,
    x: 17,
    bagY: 44,
    inventoryY: 133,
    slots: 27
};

function main(c) {
    var player = c.getPlayer();
    if (!bagPlayer(player)) return;

    var view = {source: null, fingerprint: "", amount: "all",
        message: "Kaynağı seç, sonra diğer envanterdeki slota tıkla."};
    openBag(c, player, view);
}

function bagPlayer(player) {
    return player && player.getHp() > 0 && Number(player.getGameMode()) !== 3;
}

function viewKey(player) {
    return BAG.key + ".ui." + player.getUniqueId();
}

function readBag(player) {
    var root = player.getEntityData();
    var present = root.has("PlayerPersisted");
    var persisted = present ? root.getCompound("PlayerPersisted") : mappet.createCompound();
    var saved = persisted.has(BAG.key) ? JSON.parse(String(persisted.getString(BAG.key))) : {};
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        throw new Error("Çanta kaydı okunamadı.");
    }
    return {root: root, present: present, persisted: persisted, slots: saved};
}

function fingerprint(stack) {
    return stack && !stack.isEmpty() ? String(stack.serialize().getNBTTagCompound()) : "";
}

function bagStack(bag, index) {
    var raw = bag.slots[String(index)];
    if (raw === undefined) return null;
    if (typeof raw !== "string" || !raw.length) return null;
    var stack = mappet.createItemNBT(raw);
    return stack && !stack.isEmpty() ? stack : null;
}

function stackAt(inv, bag, slot) {
    return slot.area === "bag" ? bagStack(bag, slot.index) : inv.getStack(slot.index);
}

function bagButton(ui, id, text, x, y, width, active) {
    var button = ui.button(text);
    button.background((active ? 0xff77374a : 0xff332734) | 0);
    button.id(id).rx(0.5, x - BAG.width / 2).ry(0.5, y - BAG.height / 2).wh(width, 19);
}

function slotPosition(slot) {
    var row = slot.area === "bag" ? Math.floor(slot.index / 9)
        : slot.index < 9 ? 3 : Math.floor((slot.index - 9) / 9);
    return {x: BAG.x + slot.index % 9 * BAG.slot,
        y: (slot.area === "bag" ? BAG.bagY : BAG.inventoryY) + row * 21};
}

function drawBagSlot(ui, g, inv, bag, view, slot) {
    var p = slotPosition(slot);
    var selected = view.source && view.source.area === slot.area && view.source.index === slot.index;
    var locked = slot.area === "bag" && bag.slots[String(slot.index)] !== undefined &&
        !bagStack(bag, slot.index);
    g.rect(p.x, p.y, 29, 19, (selected ? 0xffe8788c : locked ? 0xffae6545 : 0xff40303d) | 0);
    g.rect(p.x + 1, p.y + 1, 27, 17, (selected ? 0xff623142 : 0xff201a23) | 0);

    var stack = stackAt(inv, bag, slot);
    if (stack && !stack.isEmpty()) {
        var item = ui.item(stack.copy());
        item.rx(0.5, p.x + 6 - BAG.width / 2)
            .ry(0.5, p.y + 1 - BAG.height / 2).wh(16, 16);
    } else if (locked) {
        g.text("!", p.x + 12, p.y + 5, 0xffffa471 | 0);
    }
}

function openBag(c, player, view) {
    try {
        var inv = player.getInventory();
        var bag = readBag(player);
        var ui = mappet.createUI(c, "bagHandler").background();
        var g = ui.graphics();
        g.rxy(0.5, 0.5).wh(BAG.width, BAG.height).anchor(0.5, 0.5);
        g.gradient(0, 0, BAG.width, BAG.height, 0xff34212f | 0, 0xff17141d | 0);
        g.rect(0, 0, BAG.width, 2, 0xffec758b | 0);
        g.text("CODEMAN / YEDEK ÇANTA", 17, 12, 0xffffecf0 | 0);
        g.text("ÇANTA   " + Object.keys(bag.slots).length + "/" + BAG.slots,
            17, 32, 0xffec9bab | 0);
        g.text("OYUNCU ENVANTERİ", 17, 121, 0xffec9bab | 0);
        g.text(view.message, 17, 239, 0xffedc9d4 | 0);

        for (var i = 0; i < BAG.slots; i++) {
            drawBagSlot(ui, g, inv, bag, view, {area: "bag", index: i});
        }
        for (var j = 0; j < 36; j++) {
            drawBagSlot(ui, g, inv, bag, view, {area: "inv", index: j});
        }

        var click = ui.click();
        click.id("bag_grid");
        click.rxy(0.5, 0.5).wh(BAG.width, 215).anchor(0.5, 0);
        click.ry(0.5, -BAG.height / 2);
        bagButton(ui, "bag_all", "Yığın", 17, 216, 48, view.amount === "all");
        bagButton(ui, "bag_half", "Yarım", 69, 216, 48, view.amount === "half");
        bagButton(ui, "bag_one", "1 Adet", 121, 216, 50, view.amount === "one");
        bagButton(ui, "bag_clear", "Seçimi Kaldır", 177, 216, 76, false);
        bagButton(ui, "bag_close", "Kapat", 259, 216, 46, false);

        player.openUI(ui);
        mappet.set(viewKey(player), JSON.stringify(view));
    } catch (error) {
        player.send("§cÇanta açılamadı. " + error);
    }
}

function clickedSlot(ui) {
    var coordinates = ui.getData().getList("bag_grid");
    var x = Math.floor(Number(coordinates.getFloat(0)));
    var y = Math.floor(Number(coordinates.getFloat(1)));
    var offset = x - BAG.x;
    if (!isFinite(x) || !isFinite(y) || offset < 0 || offset >= 9 * BAG.slot ||
        offset % BAG.slot >= 29) return null;

    var col = Math.floor(offset / BAG.slot);
    var bagY = y - BAG.bagY;
    var invY = y - BAG.inventoryY;
    if (bagY >= 0 && bagY < 63 && bagY % 21 < 19) {
        return {area: "bag", index: Math.floor(bagY / 21) * 9 + col};
    }
    if (invY >= 0 && invY < 84 && invY % 21 < 19) {
        return {area: "inv", index: (Math.floor(invY / 21) + 1) % 4 * 9 + col};
    }
    return null;
}

function bagHandler(c) {
    var player = c.getPlayer();
    if (!bagPlayer(player)) return;
    var ui = player.getUIContext();
    if (!ui || ui.isClosed()) return;

    var key = viewKey(player);
    var raw = mappet.get(key);
    if (!raw) return;

    var action = String(ui.getLast());
    if (action === "bag_close") {
        mappet.set(key, "");
        player.closeUI();
        return;
    }

    var view = JSON.parse(String(raw));
    try {
        if (action === "bag_grid") {
            var slot = clickedSlot(ui);
            if (!slot) return;
            handleBagSlot(player, view, slot);
        } else if (action === "bag_all" || action === "bag_half" || action === "bag_one") {
            view.amount = action.substring(4);
        } else if (action === "bag_clear") {
            view.source = null;
            view.fingerprint = "";
            view.message = "Seçim kaldırıldı.";
        } else {
            return;
        }

        openBag(c, player, view);
    } catch (error) {
        player.send("§cÇanta aktarımı durdu. " + error);
        main(c);
    }
}

function handleBagSlot(player, view, slot) {
    var bag = readBag(player);
    var inv = player.getInventory();
    var stack = stackAt(inv, bag, slot);

    if (!view.source || view.source.area === slot.area) {
        view.fingerprint = fingerprint(stack);
        view.source = view.fingerprint ? slot : null;
        view.message = view.source ? "Diğer envanterden hedef slotu seç."
            : "Bu slottan alınabilecek eşya yok.";
        return;
    }

    var source = stackAt(inv, bag, view.source);
    if (!source || !view.fingerprint || fingerprint(source) !== view.fingerprint) {
        view.message = "Kaynak eşya değişti. Tekrar seç.";
    } else {
        view.message = transferBag(inv, bag, view.source, slot, source, stack, view.amount);
    }
    view.source = null;
    view.fingerprint = "";
}

function withCount(stack, count) {
    if (count === 0) return mappet.createItem("minecraft:air");
    var copy = stack.copy();
    copy.setCount(count);
    return copy;
}

function transferBag(inv, bag, from, to, source, destination, amount) {
    var intoBag = to.area === "bag";
    var bagIndex = String(intoBag ? to.index : from.index);
    var invIndex = intoBag ? from.index : to.index;
    var old = inv.getStack(invIndex).copy();
    var dest = destination && !destination.isEmpty() ? destination : null;

    if (intoBag && bag.slots[bagIndex] !== undefined && !dest) {
        return "Bu slotun kayıtlı itemi yüklenemiyor.";
    }
    if (dest && fingerprint(withCount(source, 1)) !== fingerprint(withCount(dest, 1))) {
        return "Hedefte farklı bir eşya var.";
    }

    var wanted = amount === "one" ? 1
        : amount === "half" ? Math.ceil(source.getCount() / 2) : source.getCount();
    var limit = Math.min(64, Number(source.getMaxCount()));
    var count = dest ? Number(dest.getCount()) : 0;
    var moved = Math.min(wanted, limit - count);
    if (moved < 1) return "Hedef yığın dolu.";

    var nextDestination = withCount(dest || source, count + moved);
    var nextSource = withCount(source, source.getCount() - moved);
    var nextBag = intoBag ? nextDestination : nextSource;
    var nextInv = intoBag ? nextSource : nextDestination;
    var nextSlots = {};
    Object.keys(bag.slots).forEach(function (key) { nextSlots[key] = bag.slots[key]; });
    if (nextBag.isEmpty()) delete nextSlots[bagIndex];
    else nextSlots[bagIndex] = fingerprint(nextBag);

    var persisted = mappet.createCompound(String(bag.persisted.getNBTTagCompound()));
    persisted.setString(BAG.key, JSON.stringify(nextSlots));

    try {
        inv.setStack(invIndex, nextInv);
        if (fingerprint(inv.getStack(invIndex)) !== fingerprint(nextInv)) {
            throw new Error("Envanter yazımı doğrulanamadı.");
        }
        bag.root.setCompound("PlayerPersisted", persisted);
    } catch (error) {
        inv.setStack(invIndex, old);
        if (bag.present) bag.root.setCompound("PlayerPersisted", bag.persisted);
        else bag.root.remove("PlayerPersisted");
        throw error;
    }

    return moved + " adet " + (intoBag ? "çantaya koyuldu." : "envantere alındı.");
}