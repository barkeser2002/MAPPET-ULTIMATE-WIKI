# Örnek: Meslek seçme menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](meslek-menusu-3.md) · [sonraki](meslek-menusu-5.md)

## Kod (devam)

```javascript
// Yönetici: !meslek ver <oyuncu> <meslek>, !meslek sil <oyuncu>
function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!meslek") return;

    c.cancel();

    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    var hedef = ek[2] ? c.getServer().getPlayer(ek[2]) : null, id = String(ek[3] || "").toLowerCase();

    if (hedef && ek[1] === "sil") { hedef.getStates().reset(MESLEK); hedef.getStates().reset("rp_mesai"); p.send("§7Mesleği silindi."); }
    else if (hedef && ek[1] === "ver" && bul(id)) { ata(hedef, id); p.send("§7" + hedef.getName() + ": " + bul(id).ad); }
    else p.send("§7Kullanım: §f!meslek ver <oyuncu> <" + MESLEKLER.map(function (m) { return m.id; }).join("|") + "> §7ya da §f!meslek sil <oyuncu>");
}
```

## Ayarlar

- `BEKLEME_MS`: iki meslek değişikliği arasındaki süre.
- `MESLEKLER`: meslek listesi. `id` öteki scriptlerin baktığı addır, onu değiştirirsen o scriptlerde de değiştir. `izinli: true` olan mesleği yalnız yetkili verir.

## Nasıl çalışır

- Kapalı düğme yalnız görüntüdür. Değiştirilmiş bir istemci kapalı düğmenin kimliğini de yollayabilir, bu yüzden `handler` `izinli` alanına yeniden bakar.
- İşten ayrılmak bekleme süresini sıfırlamaz. Oyuncu ayrılıp hemen yeni bir meslek seçemez.
- Meslek değişince `rp_mesai` silinir, eski mesleğin mesaisi açık kalmaz.
