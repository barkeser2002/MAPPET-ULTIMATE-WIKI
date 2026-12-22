# Örnek: Ara sahne

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](ara-sahne-2.md) · [sonraki](ara-sahne-4.md)

## Kod (devamı)

```javascript
// Sahne sürdükçe her tik çalışır
function dongu(c)
{
    var ad = String(c.getPlayer().getName());
    var s = oku(ad);

    if (!s) return;

    // Oyuncu nesnesi her adımda yeniden alınır: ölüp doğan oyuncunun nesnesi değişir
    var p = c.getServer().isOnline(ad) ? c.getServer().getPlayer(ad) : null;

    if (!p) { kapat(c, ad, s); return; }                // oyundan çıktı: "giris" onu geri alır

    try
    {
        if (ilerlet(c, p, s)) { yaz(ad, s); c.scheduleScript("dongu", 0); return; }     // 0: hemen sonraki tik
    }
    catch (e) { p.send("§cSahne yarıda kesildi: " + e); }                               // oyuncu kilitli kalmasın

    kapat(c, ad, s);
    geriAl(p);
    p.getStates().setNumber(STATE, 1);
}

// Bir tiklik ilerleme; sahne bittiyse false döner
function ilerlet(c, p, s)
{
    if (s.t === AKTOR_TIKI) aktorleriCagir(c, p, s);

    while (s.sira < ADIMLAR.length && ADIMLAR[s.sira].t <= s.t) uygula(c, p, s, ADIMLAR[s.sira++]);

    if (s.t < s.sozBitis && s.t % 20 === 0) p.sendActionBar(s.soz);                     // yazı solmasın diye yenilenir

    s.t++;

    return s.t <= BITIS && !(s.t > 20 && p.isSneaking());
}

function aktorleriCagir(c, p, s)
{
    for (var ad in AKTORLER)
    {
        var a = AKTORLER[ad];
        var npc = c.getWorld().spawnNpc(a.npc, "default", a.x, a.y, a.z, a.yaw, 0, a.yaw);

        if (npc) s.aktor[ad] = String(npc.getUniqueId());
        else p.send("§cPanelde \"" + a.npc + "\" adında bir NPC yok.");
    }
}

// Güvenlik: sahne sürerken sunucu kapanırsa aktörler haritada kalmasın
function omur(c)
{
    if (c.getSubject().getTicks() > BITIS + 100) c.getSubject().remove();
}
```
