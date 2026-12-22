var ESIK = 4;             // Bu hasar ve üstü "ağır" sayılır
var ORAN = 0.6;           // Hasarın yüzde kaçı birikir
var MAKS_ENERJI = 60;     // En yüksek enerji
var HAZIR_SEVIYE = 20;    // "Hazır" mesajı seviyesi
var MIN_ENERJI = 10;      // Boşaltmak için gereken en az enerji
var CARPAN = 1.0;         // Enerji x çarpan = hasar
var SIZMA_SURE = 60000;   // Her 60 sn'de bir enerji sızar
var SIZMA_ORAN = 0.1;     // Her sızmada %10 azalır
var MENZIL = 10;
var ACI_ESIGI = 15;

// Otomatik ayırıcı: hasar değeri varsa biriktir, yoksa serbest bırak
function main(c) {
    var hasar = c.getValue("damage");
    if (hasar && hasar > 0) {
        biriktir(c);
    } else {
        serbest(c);
    }
}

function biriktir(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;

    var hasar = c.getValue("damage");
    if (!hasar || hasar < ESIK) return;

    var states = oyuncu.getStates();
    var eski = states.getNumber("darbe_enerji");
    var yeni = Math.min(MAKS_ENERJI, eski + hasar * ORAN);

    states.setNumber("darbe_enerji", yeni);
    states.setNumber("darbe_zaman", Date.now());

    if (eski < HAZIR_SEVIYE && yeni >= HAZIR_SEVIYE) {
        oyuncu.send("§6§lDarbe Biriktirme: §eEnerji hazır! Karşı saldırı yapabilirsin.");
    } else {
        oyuncu.send("§6Birikmiş enerji: §e" + Math.floor(yeni) + "§6/" + MAKS_ENERJI);
    }
}

function serbest(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;

    var states = oyuncu.getStates();
    var enerji = states.getNumber("darbe_enerji");

    var gecen = Date.now() - states.getNumber("darbe_zaman");
    var sizma = Math.floor(gecen / SIZMA_SURE);
    if (sizma > 0) {
        enerji = enerji * Math.pow(1 - SIZMA_ORAN, sizma);
    }

    if (enerji < MIN_ENERJI) {
        oyuncu.send("§7Yeterli enerji birikmedi. (" + Math.floor(enerji) + "/" + MIN_ENERJI + ")");
        return;
    }

    var hedef = hedefBul(c, oyuncu);
    if (!hedef) {
        oyuncu.send("§eBakışınızda kimse bulunamadı.");
        return;
    }

    states.setNumber("darbe_enerji", 0);

    var verilen = enerji * CARPAN;
    hedef.damage(verilen);

    oyuncu.send("§c§lKARŞI SALDIRI! §e" + Math.floor(verilen) + " §chasar boşaltıldı.");
    hedef.send("§4" + oyuncu.getName() + " biriktirdiği tüm enerjiyi sana boşalttı!");
}

function hedefBul(c, oyuncu) {
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();

    var eyeY = pos.y + 1.62;
    var yawRad = rot.z * (Math.PI / 180);
    var pitchRad = rot.x * (Math.PI / 180);

    var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
    var dirY = -Math.sin(pitchRad);
    var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

    var yakinlar = world.getEntities(pos.x, pos.y, pos.z, MENZIL + 1);
    var enIyiHedef = null;
    var enIyiAci = ACI_ESIGI;

    for (var i = 0; i < yakinlar.length; i++) {
        var e = yakinlar[i];
        if (!e || e.isSame(oyuncu) || !(e.isPlayer() || e.isNpc())) continue;

        var ePos = e.getPosition();
        var toX = ePos.x - pos.x;
        var toY = (ePos.y + 1.0) - eyeY;
        var toZ = ePos.z - pos.z;
        var mesafe = Math.sqrt(toX * toX + toY * toY + toZ * toZ);
        if (mesafe > MENZIL || mesafe < 0.01) continue;

        var dot = dirX * (toX / mesafe) + dirY * (toY / mesafe) + dirZ * (toZ / mesafe);
        var aci = Math.acos(Math.max(-1, Math.min(1, dot))) * (180 / Math.PI);

        if (aci < enIyiAci) {
            enIyiAci = aci;
            enIyiHedef = e;
        }
    }
    return enIyiHedef;
}