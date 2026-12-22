// sans-iksiri.js - Şans iksiri
// İçilince ağırlıklı bir tablodan rastgele etki veren şişe
// Bağlama: FinishedUsing -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/sans-iksiri.md (oyunda denenmedi)

var SONUCLAR = [
    { ad: "§bRüzgâr gibi", agirlik: 30, etki: "speed", sure: 20, seviye: 1, tur: "cloud" },
    { ad: "§cDev gücü", agirlik: 25, etki: "strength", sure: 15, seviye: 1, tur: "crit" },
    { ad: "§eAltın deri", agirlik: 20, etki: "absorption", sure: 30, seviye: 1, tur: "happyVillager" },
    { ad: "§aTam can", agirlik: 10, etki: "", sure: 0, seviye: 0, tur: "heart" },
    { ad: "§dHafifleme", agirlik: 8, etki: "levitation", sure: 4, seviye: 1, tur: "endRod" },
    { ad: "§8Karanlık", agirlik: 7, etki: "blindness", sure: 6, seviye: 0, tur: "largesmoke" }
];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var s = sec();

    if (s.etki === "") p.setHp(p.getMaxHp());
    else p.applyPotion(mappet.getPotion(s.etki), s.sure * 20, s.seviye, true);

    p.sendTitleDurations(5, 30, 10);
    p.sendTitle(s.ad);
    p.sendSubtitle(s.sure > 0 ? "§7" + s.sure + " saniye" : "§7Hemen etkili");

    var m = govde(p);

    fx(c.getWorld(), s.tur, m, 30, 0.5, 0.05);
    ses(c.getWorld(), "entity.experience_orb.pickup", m, 1, 0.8);
}

// Ağırlığa göre seçim: 0 ile toplam arasında bir sayı tut, payları sırayla düş
function sec()
{
    var toplam = 0, i;

    for (i = 0; i < SONUCLAR.length; i++) toplam += SONUCLAR[i].agirlik;

    var kalan = Math.random() * toplam;

    for (i = 0; i < SONUCLAR.length; i++)
    {
        kalan -= SONUCLAR[i].agirlik;

        if (kalan < 0) return SONUCLAR[i];
    }

    return SONUCLAR[0];
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
