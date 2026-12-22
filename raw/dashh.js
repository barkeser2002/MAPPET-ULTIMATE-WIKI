// ============================================================================
// Mappet 1.12.2 - Hucum (Dash/Charge) Yetenegi
// Ac/kapa calisir: acinca surekli hiz verir, kosarken yakinindaki dusmanlar
// periyodik olarak hasar alir + firlatilir (dogrudan entity motion ile "ucma").
// Tekrar tetiklenince kapanir.
// ============================================================================

var HUCUM = {
    SPEED_AMPLIFIER: 5,        // Hiz seviyesi (0=Speed I, 2=Speed III, vs.)
    HIT_RADIUS: 2,           // oyuncu etrafinda ne kadar mesafedeki dusmanlar vurulsun
    HASAR: 10.0,                // dogrudan hasar miktari (kalp degil, ham deger - 2.0 = 1 kalp) - dusuruldu
    FIRLATMA_YATAY: 21.6,       // oyuncudan uzaga yatay firlatma gucu
    FIRLATMA_DIKEY: 1,       // yukari firlatma gucu (ucma hissi)
    TARAMA_ARALIK_TICK: 1      // kac tick'te bir hasar/firlatma taramasi yapilsin (~0.3 sn)
};

// ============================================================================
// TETIKLEME (ac/kapa)
// ============================================================================
function main(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;

    var states = oyuncu.getStates();
    var aktifMi = stateVarMi(states, "ss_hucum_active");

    if (aktifMi) {
        hucumuKapat(oyuncu, states);
    } else {
        hucumuAc(c, oyuncu, states);
    }
}

// ============================================================================
// AC
// ============================================================================
function hucumuAc(c, oyuncu, states) {
    stateAyarla(states, "ss_hucum_active", true);

    oyuncu.send("\u00A7b\u00A7lHUCUM \u00A7aA\u00C7ILDI \u00A77- \u00F6n\u00fcne \u00e7\u0131kanlar u\u00e7acak!");
    guvenliKomut(oyuncu, "effect @s minecraft:speed 99999 " + HUCUM.SPEED_AMPLIFIER + " true");

    try {
        var pos = oyuncu.getPosition();
        oyuncu.playSound("minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.6);
    } catch (e) {}

    hucumDongu(c, states, 0);
}

// ============================================================================
// KAPAT
// ============================================================================
function hucumuKapat(oyuncu, states) {
    stateSil(states, "ss_hucum_active");

    oyuncu.send("\u00A7b\u00A7lHUCUM \u00A7cKAPANDI\u00A77.");
    guvenliKomut(oyuncu, "effect @s minecraft:speed 0");
}

// ============================================================================
// ANA DONGU (aktif oldugu surece calisir, kapatilinca kendini durdurur)
// Onemli: oyuncu referansi HER TICK'te taze (c.getSubject()) cekilir, eski/
// closure'dan gelen referansa guvenilmez. Uzun sureli acik kalan dongularda
// eski referans "bayatlayip" motor tarafindan bulunamayabilir
// ("Entity ... cannot be found" hatasi tam olarak buradan kaynaklanir).
// ============================================================================
function hucumDongu(c, states, tick) {
    var oyuncu = c.getSubject();

    // Oyuncu artik gecerli degilse (cikti, oldu, taze bulunamiyor vs.)
    // dongu guvenli sekilde durur ve state'i temizler.
    if (!oyuncu || !oyuncu.isPlayer()) {
        try { stateSil(states, "ss_hucum_active"); } catch (e0) {}
        return;
    }

    // Kapatildiysa dongu burada biter (bir daha zamanlanmiyor)
    if (!stateVarMi(states, "ss_hucum_active")) return;

    if (tick % HUCUM.TARAMA_ARALIK_TICK === 0) {
        vurVeFirlat(oyuncu);
    }

    c.scheduleScript(1, function (ctx) {
        hucumDongu(ctx, states, tick + 1);
    });
}

// ============================================================================
// YAKINDAKI DUSMANLARA HASAR + FIRLATMA (dogrudan entity API uzerinden)
// Komut (/effect) yerine bunu kullaniyoruz: oyuncu.setMotion() zaten
// ag_cek.txt'de kanitlanmis calisiyor, ayni metod entity'lerde de calismali.
// ============================================================================
function vurVeFirlat(oyuncu) {
    var world = oyuncu.getWorld();
    var pos = oyuncu.getPosition();

    // Yakindaki entity listesini almak icin birkac olasi API adini dene
    var yakinlar = null;
    try { yakinlar = world.getEntities(pos.x, pos.y, pos.z, HUCUM.HIT_RADIUS); } catch (e1) {}
    if (yakinlar === null) { try { yakinlar = world.getEntitiesInRadius(pos.x, pos.y, pos.z, HUCUM.HIT_RADIUS); } catch (e2) {} }
    if (yakinlar === null) { try { yakinlar = world.getEntitiesInRange(pos.x, pos.y, pos.z, HUCUM.HIT_RADIUS); } catch (e3) {} }
    if (yakinlar === null) { try { yakinlar = oyuncu.getNearbyEntities(HUCUM.HIT_RADIUS); } catch (e4) {} }

    if (yakinlar === null) {
        // Hicbir entity-arama fonksiyonu calismadi - konsola bir kere bilgi birak
        try { oyuncu.send("\u00A7c[HUCUM] Entity listesi al\u0131namad\u0131 (API uyumsuzlu\u011fu)."); } catch (e5) {}
        return;
    }

    for (var i = 0; i < yakinlar.length; i++) {
        var hedef = yakinlar[i];
        if (!hedef) continue;

        // Kendini vurmasin diye kontrol - once gercek API metodu (isSame),
        // olmazsa obje referansi, o da olmazsa UUID/isim karsilastirmasi
        var kendisiMi = false;
        try { if (hedef.isSame(oyuncu)) kendisiMi = true; } catch (eA0) {}
        if (!kendisiMi) { try { if (hedef === oyuncu) kendisiMi = true; } catch (eA1) {} }
        if (!kendisiMi) { try { if (hedef.getUniqueId().toString() === oyuncu.getUniqueId().toString()) kendisiMi = true; } catch (eA2) {} }
        if (!kendisiMi) { try { if (hedef.getName() === oyuncu.getName()) kendisiMi = true; } catch (eA3) {} }
        if (kendisiMi) continue;

        var hpos = null;
        try { hpos = hedef.getPosition(); } catch (eC) {}
        if (hpos === null) continue;

        var dx = hpos.x - pos.x;
        var dz = hpos.z - pos.z;
        var mesafe = Math.sqrt(dx * dx + dz * dz);
        if (mesafe < 0.001) { dx = 1; dz = 0; mesafe = 1; }

        var nx = dx / mesafe;
        var nz = dz / mesafe;

        // --- HASAR (birkac olasi metod sirayla denenir) ---
        try { hedef.damage(HUCUM.HASAR); }
        catch (eD) {
            try { hedef.attackEntityFrom(oyuncu, HUCUM.HASAR); }
            catch (eE) {
                try { hedef.hurt(HUCUM.HASAR); }
                catch (eF) {
                    try {
                        var suankiCan = hedef.getHealth();
                        hedef.setHealth(suankiCan - HUCUM.HASAR);
                    } catch (eG) {}
                }
            }
        }

        // --- FIRLATMA (oyuncudan uzaga + yukari) ---
        try {
            hedef.setMotion(nx * HUCUM.FIRLATMA_YATAY, HUCUM.FIRLATMA_DIKEY, nz * HUCUM.FIRLATMA_YATAY);
        } catch (eH) {}

        // --- HASAR ALANLARDA "Bayiltma3" EVENT'INI TETIKLE ---
        try {
            var hedefIsim = hedef.getName();
            if (hedefIsim) {
                oyuncu.executeCommand("mp event trigger " + hedefIsim + " Bayiltma3");
            }
        } catch (eJ) {}
    }

    // Kucuk carpisma sesi/efekti (opsiyonel, gorsel geri bildirim)
    try {
        var pCrit = mappet.getParticleType("crit");
        if (pCrit !== null) {
            world.spawnParticles(pCrit, true, pos.x, pos.y + 1, pos.z, 10, 0.6, 0.3, 0.6, 0.3);
        }
    } catch (eI) {}
}

// ============================================================================
// STATE YARDIMCILARI (surumler arasi farkli metod isimlerini dener)
// ============================================================================
function stateVarMi(states, isim) {
    try { return states.has(isim); } catch (e1) {}
    return false;
}

function stateAyarla(states, isim, deger) {
    try { states.setBoolean(isim, deger); return; } catch (e1) {}
    try { states.set(isim, deger); return; } catch (e2) {}
    try { states.setNumber(isim, deger ? 1 : 0); } catch (e3) {}
}

function stateSil(states, isim) {
    try { states.reset(isim); return; } catch (e1) {}
    try { states.remove(isim); return; } catch (e2) {}
    try { states.delete(isim); return; } catch (e3) {}
    try { states.unset(isim); return; } catch (e4) {}
    try { states.setBoolean(isim, false); } catch (e5) {}
}

// Komut calistirirken hata patlarsa script'in tamamen durmamasi icin sarmalayici.
function guvenliKomut(oyuncu, komut) {
    try { oyuncu.executeCommand(komut); } catch (e) {}
}