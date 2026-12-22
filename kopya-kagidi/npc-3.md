# Kopya kâğıdı: NPC

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](npc-2.md)

## Can, hasar, ölüm

- `setMaxHp(60)` tek başına canı doldurmaz; ardından `setHp(60)`. Durum değişince ve NPC yeniden yüklenince panodaki en yüksek can geri gelir.
- `npc.damage(n)` boşluk hasarıdır, `setInvincible` açık olsa da işler. `damageAs(kim, n)` normal saldırıdır.
- `npc.kill()` ölüm animasyonu ve ganimetle öldürür, `setKillable(false)` olanı da. `npc.remove()` iz bırakmadan siler.
- Dost hizipteki oyuncu NPC'ye hasar veremez; yaratıcı kipteki verebilir.
- NPC'nin de state'i vardır: `npc.getStates()`. NPC ile birlikte silinir.

## Temizlik kalıbı

```javascript
// Sahibin state'inde kimliği duran NPC'yi kaldırır
function eskiyiKaldir(c, p)
{
    var st = p.getStates(), kimlik = String(st.getString("npc_kimlik"));

    st.reset("npc_kimlik");

    if (!kimlik) return;

    var npc = c.getServer().getEntity(kimlik);

    if (npc) npc.remove();
}

function cagir(c, p)
{
    eskiyiKaldir(c, p);

    var s = p.getPosition();
    var npc = c.getWorld().spawnNpc("asker", s.x, s.y, s.z);

    if (!npc) { p.send("§cNPC bulunamadı: asker"); return; }

    p.getStates().setString("npc_kimlik", npc.getUniqueId());
}
```

NPC'ler dünyayla kaydedilir; çağıran script silmezse birikir. Kişi başı sınır koy ve ömür ver: [çalışma İ5](../calismalar/ileri/npc-nobetci.md).
