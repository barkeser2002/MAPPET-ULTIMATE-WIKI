# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 8/8 · [önceki](aksiyon-7.md)

```javascript
                return "§e" + sad + " için TÜM hayat kaydı ve anılar silinecek. Onaylamak için 8 sn içinde tekrar bas.";
            }

            var adet = kayitSilAdlari(c, sad);

            st.setNumber("mh_onay", 0);
            temizTaslak(["f_sil"]);
            denetimEkle(c, self, sad, "Hayat kaydı silindi (" + adet + " kayıt)");

            return "§a" + sad + " kayıtları silindi (" + adet + ").";
        }

        var kisi = temiz(v("f_op"), 16);

        if (!/^[A-Za-z0-9_]{1,16}$/.test(kisi)) return "§cGeçerli bir oyuncu adı yaz.";

        var ops = operatorler(c);
        var j = ops.indexOf(lc(kisi));

        if (id === "a_op_ver")
        {
            if (j >= 0 || SAHIPLER.indexOf(lc(kisi)) >= 0) return "§c" + kisi + " zaten operatör.";

            ops.push(lc(kisi));
            SS(c).setString("mh_op", JSON.stringify(ops));
            temizTaslak(["f_op"]);
            denetimEkle(c, self, kisi, "Operatör yetkisi verildi");
            bilgiAl(c, kisi, "Hafıza Makinesi operatörü oldun!");

            return "§a" + kisi + " artık operatör.";
        }

        if (j < 0) return "§c" + kisi + " operatör değil.";

        ops.splice(j, 1);
        SS(c).setString("mh_op", JSON.stringify(ops));
        temizTaslak(["f_op"]);
        denetimEkle(c, self, kisi, "Operatör yetkisi alındı");

        return "§a" + kisi + " yetkisi alındı.";
    }

    return "§cBilinmeyen işlem: " + id;
}
```
