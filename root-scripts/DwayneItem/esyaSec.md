# DwayneItem.js — esyaSec() (satır 372)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tıklanan slottaki eşyayı kaydeder, paneli kapatır
function esyaSec(c, p, ctx, idx)
{
    var st = p.getStates();
    var ad = durum(st, K_BAKILAN);
    var hedef = ad !== "" ? c.getServer().getPlayer(ad) : null;

    if (!hedef)
    {
        p.closeUI();
        bilgi(p, "§c[Envanter] '" + ad + "' artık çevrimiçi değil.");

        return;
    }

    var envanter = hedef.getInventory();

    if (isNaN(idx) || idx < 0 || idx >= envanter.size()) return;

    // Her zaman o anki (güncel) eşyayı al; panel açıldıktan sonra değişmiş olabilir
    var item = envanter.getStack(idx);

    if (!item || item.isEmpty())
    {
        durumYaz(ctx, "Bu slot boş, başka bir slot seç.", false);

        return;
    }

    var snbt = String(item.serialize().stringify());
    var adi = esyaAdi(item);

    st.setString(K_ESYA, snbt);
    st.setString(K_ESYAAD, adi);
    st.setString(K_HEDEF, ad);
    st.setString(K_MORPH, morphMetni(hedef));

    p.closeUI();
    bilgi(p, "§a[Envanter] Seçildi: §f" + adi + " §7(" + ad + "). Scripti tekrar çalıştırınca NPC gelecek.");
}
```
