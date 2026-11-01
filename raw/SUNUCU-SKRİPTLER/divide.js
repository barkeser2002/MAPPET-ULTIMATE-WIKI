// divide.js — Mappet 1.12.2
// "Vali" komutu: baktığın oyuncuya, SADECE onun göreceği mavi bir sohbet mesajı yollar.
//
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/divide.js
//
// Kullanım (iki yol):
//   1) Doğrudan komut:  /mp script exec @s divide.js
//      (istersen isimle: hedefi ismen seçmek için 2. yolu kullan)
//   2) Sohbet tetikleyici: Mappet Ayarları > Global Triggers > Chat -> Script: divide.js
//      sonra sohbete:  !divide          -> baktığın oyuncuya
//                      !divide OyuncuAdi -> ismen belirttiğin oyuncuya
//
// NOT: 1.12.2'de Mappet kendi başına yeni bir "/divide" komutu KAYDEDEMEZ (mod gerekir).
//      Yukarıdaki iki yol bunun pratik karşılığıdır.

var CONFIG = {
    CHAT_KOMUT: "!divide",   // sohbet tetikleyicisinde kullanılacak kelime
    MENZIL: 64,              // baktığın oyuncuyu arama menzili (blok)
    KONI: 0.985,             // nişan toleransı (1.0 = tam merkez, 0.97 = daha affedici)
    YETKILILER: [],          // boş dizi = herkes kullanabilir. Örn: ["bariskeser", "Vali"]

    MSG_HEDEF:     "§bVali, gücünü veya istediğin bir şeyini yarıya indirdi!",
    MSG_GONDEREN:  "§a[+] Mesaj §f%s§a isimli oyuncunun ekranına başarıyla gönderildi.",
    MSG_HEDEF_YOK: "§cBaktığın tarafta bir oyuncu bulunamadı!",
    MSG_YETKI_YOK: "§cBu komutu kullanmak için yetkin yok!"
};

function yetkiliMi(p) {
    if (!CONFIG.YETKILILER || CONFIG.YETKILILER.length === 0) return true;

    var isim = String(p.getName());

    for (var i = 0; i < CONFIG.YETKILILER.length; i++) {
        if (String(CONFIG.YETKILILER[i]).toLowerCase() === isim.toLowerCase()) return true;
    }

    return false;
}

// İsme göre çevrimiçi oyuncu bul (sohbetten "!divide OyuncuAdi" geldiğinde)
function isimleBul(c, isim) {
    var list = c.getServer().getEntities("@a[name=" + isim + "]");

    if (!list || list.size() === 0) return null;

    return list.get(0);
}

// 1. yöntem: doğrudan nişan (blok arkasındaki oyuncuyu seçmez)
function nisanIleBul(p) {
    var result = p.rayTrace(CONFIG.MENZIL);

    if (!result || !result.isEntity()) return null;

    var target = result.getEntity();

    if (!target || !target.isPlayer() || target.isSame(p)) return null;

    return target;
}

// 2. yöntem (yedek): bakış yönüne en yakın hizadaki oyuncuyu al
function koniIleBul(c, p) {
    var pos = p.getPosition();
    var look = p.getLook();
    var ey = pos.y + p.getEyeHeight();

    var list = c.getWorld().getEntities(pos.x, ey, pos.z, CONFIG.MENZIL);

    if (!list) return null;

    var best = null;
    var bestDot = CONFIG.KONI;

    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);

        if (!e || !e.isPlayer() || e.isSame(p)) continue;

        var tp = e.getPosition();
        var dx = tp.x - pos.x;
        var dy = (tp.y + e.getEyeHeight()) - ey;
        var dz = tp.z - pos.z;
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 0.01 || dist > CONFIG.MENZIL) continue;

        var dot = (dx * look.x + dy * look.y + dz * look.z) / dist;

        if (dot > bestDot) {
            bestDot = dot;
            best = e;
        }
    }

    return best;
}

function main(c) {
    var p = c.getSubject();

    if (!p) p = c.getPlayer();
    if (!p || !p.isPlayer()) return;

    // Sohbet tetikleyicisinden mi geldi? (doğrudan /mp script exec ile boş gelir)
    var msg = "";
    try { msg = String(c.getValue("message") || ""); } catch (e) {}

    var isim = "";

    if (msg.length > 0) {
        if (msg.toLowerCase().indexOf(CONFIG.CHAT_KOMUT.toLowerCase()) !== 0) return;

        try { c.cancel(); } catch (e1) {}

        isim = msg.substring(CONFIG.CHAT_KOMUT.length).replace(/^\s+|\s+$/g, "");
    }

    if (!yetkiliMi(p)) {
        p.send(CONFIG.MSG_YETKI_YOK);
        return;
    }

    var target = null;

    if (isim.length > 0) {
        target = isimleBul(c, isim);
    } else {
        target = nisanIleBul(p);

        if (!target) target = koniIleBul(c, p);
    }

    if (!target) {
        p.send(CONFIG.MSG_HEDEF_YOK);
        return;
    }

    // Mesaj sadece hedefin ekranına düşer
    target.send(CONFIG.MSG_HEDEF);

    // Gönderene bilgi
    p.send(CONFIG.MSG_GONDEREN.replace("%s", String(target.getName())));
}
