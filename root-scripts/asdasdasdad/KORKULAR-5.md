# asdasdasdad.js — KORKULAR (satır 572)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](KORKULAR-4.md) · [sonraki](KORKULAR-6.md)

```javascript
    // ---------------- PSİKOLOJİK ----------------
    { id: 16, kat: "psi", ad: "İzleniyorsun", sn: "anlık", ac: "'Biri seni izliyor...' mesajı.", f: function (c, op, h, y) { try { h.send("§8§oBiri seni izliyor..."); h.sendActionBar("§8§oBiri seni izliyor..."); } catch (e) {} } },
    { id: 17, kat: "psi", ad: "Sahte Çıkış Mesajı", sn: "anlık", ac: "Rastgele biri ayrılmış gibi gösterir.", f: function (c, op, h, y) { try { h.send("§e" + rastgeleDiger(c, h, op) + " oyundan ayrıldı"); } catch (e) {} } },
    { id: 18, kat: "psi", ad: "Gizemli Mesaj", sn: "anlık", ac: "Karışık harfli tehdit mesajı.", f: function (c, op, h, y) { try { h.send("§8§kaaaaaaa§r §4Seni görüyorum... §8§kaaaaaaa"); } catch (e) {} } },
    { id: 19, kat: "psi", ad: "Varlık Uyarısı", sn: "anlık", ac: "Sahte 'varlık algılandı' hatası.", f: function (c, op, h, y) { try { h.send("§c[Sistem] Varlık algılandı: §k??????§c yakınında."); } catch (e) {} ses(c, h, "entity.wither.ambient", 0.5, 0.6, 0, 0); } },
    { id: 39, kat: "psi", ad: "Radyo Sesi", sn: "anlık", ac: "Parazitli radyo: 'seni bulduk'.", f: function (c, op, h, y) { ses(c, h, "block.note.basedrum", 0.6, 0.3, 0, 0); sesRastgele(c, h, "entity.ghast.ambient", 0.5, 0.4, 8); try { h.send("§8§o[Radyo] §f...§k...§f...seni bulduk..."); } catch (e) {} } },
    { id: 40, kat: "psi", ad: "Sistem Hatası", sn: "anlık", ac: "Sahte hata + 'İzleme aktif'.", f: function (c, op, h, y) { try { h.send("§c[Sistem] HATA: varlık_algılama.js"); } catch (e) {} try { h.send("§c[Sistem] İzleme aktif: §k?????????"); } catch (e) {} ses(c, h, "entity.wither.ambient", 0.4, 0.5, 0, 0); } },
```
