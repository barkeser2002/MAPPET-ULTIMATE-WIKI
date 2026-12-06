# Çalışma O2: Bakılan oyuncuyu süreli dondurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](sureli-dondurma-2.md) · [sonraki](sureli-dondurma-4.md)

```javascript
function bakilanOyuncu(p)
{
    var isin = p.rayTrace(MENZIL);

    if (!isin || !isin.isEntity()) return null;

    var e = isin.getEntity();

    return (e && e.isPlayer() && !e.isSame(p)) ? e : null;
}

function coz(c, ad, bitis)
{
    var hedef = c.getServer().getPlayer(ad);

    if (!hedef) return;

    var st = hedef.getStates();

    if (st.getNumber("don_bitis") !== bitis) return;   // yeniden dondurulmuş: onu sonraki çağrı çözer

    st.reset("don_bitis");
    hedef.unlockPosition();
    hedef.unlockRotation();
    hedef.sendActionBar("§aÇözüldün.");
}

// player_login tetikleyicisine bağlanır: yarım kalmış kilidi temizler
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !p.getStates().has("don_bitis")) return;

    p.getStates().reset("don_bitis");
    p.unlockPosition();
    p.unlockRotation();
}
```

## Neden böyle

- Bekleme süresi hedef bulunduktan sonra yazılıyor. Boşa basan oyuncu 15 saniye cezalandırılmaz.
- `don_bitis` hem işaret hem jetondur. İkinci dondurma bu değeri değiştirir; ilk dondurmanın `coz` çağrısı geldiğinde değer kendi `bitis` sayısına eşit olmadığı için dokunmadan çıkar.
- `coz` hedefi adıyla yeniden bulur. Hedef çıkmışsa hiçbir şey yapmaz; kilit ve işaret oyuncuyla birlikte kalır. Onu `giris` temizler.
- `lockRotation` sırası yaw, pitch, kafa yaw'dır; `getRotations()` ise pitch, yaw, kafa yaw verir. Karıştırmamak için tek tek okuyan yöntemler kullanıldı.
- 1 tick 50 milisaniyedir; `SURE_TICK * 50` süreyi `Date.now()` ile aynı birime çevirir.
