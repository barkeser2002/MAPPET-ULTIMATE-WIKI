# codemanskilltree.js — agacIsle() (satır 1820)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](agacIsle.md)

```javascript
    }

    if (last.indexOf("t_") === 0) {
        var k = last.substring(2);
        if (SEKMELER.indexOf(k) < 0 || k === v.sekme) {
            if (o.iade !== undefined) guncelle(uc, p, L, v, o);
            return;
        }
        sekmeyeGec(uc, p, L, v, o, k);
        return;
    }

    if (last === "ac") {
        if (satinAl(c, p, v)) {
            bakimOyuncu(c, p, true);
            o.ust = 1; o.agac = 1; o.detay = 1; o.sekme = 1;
        } else {
            o.detay = 1;
        }
        guncelle(uc, p, L, v, o);
        return;
    }

    if (last === "iade") {
        if (!CFG.iadeAcik) return;
        if (v.liste.length <= 1) {
            mesaj(p, "Geri alinacak muhur yok.", { t: "bilgi", b: "IADE" });
            return;
        }
        if (!ck.iade || simdi() - ck.iade > 6000) {
            ck.iade = simdi();
            onbellekYaz(p, ck);
            mesaj(p, "Tum muhurler sokulecek, " + Math.floor(istatistik(v).harcanan * CFG.iadeOrani) +
                " puan geri gelecek. Onaylamak icin 6 sn icinde IADE'ye tekrar bas.", { t: "hata", b: "EMIN MISIN?" });
            guncelle(uc, p, L, v, { iade: true });
            return;
        }
        ck.iade = 0;
        onbellekYaz(p, ck);
        var geri = Math.floor(istatistik(v).harcanan * CFG.iadeOrani);
        sifirlaVeri(c, p, v.puan + geri);
        v = veriOku(p);
        bakimOyuncu(c, p, true);
        ses(p, "minecraft:block.portal.travel", 1.6);
        mesaj(p, geri + " kan puani damarlarina geri akti.", { t: "puan", b: "MUHURLER SOKULDU" });
        guncelle(uc, p, L, v, { ust: 1, agac: 1, secim: 1, detay: 1, iade: false, sekme: 1 });
        return;
    }

    if (o.iade !== undefined) guncelle(uc, p, L, v, o);
}
```
