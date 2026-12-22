# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](aksiyon-5.md) · [sonraki](aksiyon-7.md)

```javascript
        if (id === "a_m_ekle")
        {
            var gzm = Number(st.getNumber("mh_mgiz")) || 1;
            var ym = Number(temiz(v("f_myil"), 4));
            var e3 = aniEkle(c, had, isNaN(ym) ? 0 : ym, v("f_mbas"), v("f_myazi"), Math.min(gzm, sev), self, true);

            if (e3 === "")
            {
                temizTaslak(["f_myil", "f_mbas", "f_myazi"]);
                denetimEkle(c, self, had, "Anı yerleştirildi: " + temiz(v("f_mbas"), 30));
            }

            return bas(e3, "Sahte anı " + had + " deneğinin zihnine yerleştirildi.");
        }

        var lm = anilar(c, had);
        var msec = ilkKelime(metin(st.getString("mhs_q_mud")));
        var hedefAni = null;

        for (var mi = 0; mi < lm.length; mi++) if (("#" + lm[mi].id) === msec) hedefAni = lm[mi];

        if (hedefAni === null && lm.length > 0) hedefAni = lm[0];
        if (hedefAni === null) return "§cSeçili anı yok.";
        if (hedefAni.gizli > sev) return "§cBu anıya erişimin yok (şifreli).";

        if (id === "a_m_bast")
        {
            hedefAni.bast = !hedefAni.bast;
            aniYaz(c, had, lm);
            denetimEkle(c, self, had, (hedefAni.bast ? "Anı bastırıldı: " : "Anı geri getirildi: ") + kisalt(hedefAni.baslik, 30));

            return "§a" + (hedefAni.bast ? "Anı bastırıldı; denek artık hatırlamıyor." : "Anı geri getirildi.");
        }

        if (Number(st.getNumber("mh_onay2")) < simdi())
        {
            st.setNumber("mh_onay2", simdi() + 8000);

            return "§eAnı KALICI olarak silinecek. Onaylamak için 8 sn içinde tekrar bas.";
        }
```
