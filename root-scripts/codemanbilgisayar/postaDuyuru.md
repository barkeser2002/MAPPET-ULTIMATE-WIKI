# codemanbilgisayar.js — postaDuyuru() (satır 4587)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// /mp script exec <oyuncu> bilgisayar postaDuyuru {kimden:"Belediye",konu:"...",mesaj:"..."}
function postaDuyuru(c) {
    try {
        basla(c);
        var kim = arg(c, "kimden", "Sunucu"), konu = arg(c, "konu", "Duyuru"), mesaj = arg(c, "mesaj", "");
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        if (!trim(mesaj)) { if (p) p.send("§cKullanim: postaDuyuru {kimden:\"Belediye\",konu:\"...\",mesaj:\"...\"}"); return; }
        mesaj = mesaj.replace(/\\n/g, "\n");
        var liste = rehberListe(), n = 0;
        for (var i = 0; i < liste.length; i++) {
            if (sistemPostasi(c, liste[i].ad, kim, konu, mesaj, { duyuru: true })) n++;
        }
        if (p) p.send("§a[AthenaOS] Duyuru " + n + " kisiye gonderildi.");
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] postaDuyuru: " + e); } catch (e3) {}
    }
}
```
