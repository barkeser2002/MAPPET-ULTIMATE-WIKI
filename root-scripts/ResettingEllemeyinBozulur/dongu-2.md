# ResettingEllemeyinBozulur.js — dongu() (satır 237)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dongu.md)

```javascript
                if (sahip) sahip.send("§e[Morph Kayıt] " + SILME_DAKIKA + " dakika doldu, tüm oyuncuların morph state'leri silindi. Kayıt sıfırdan devam ediyor.");
            }
            catch (e0) {}
        }

        var epoch = sayi(gs, K_EPOCH);
        var liste = server.getAllPlayers();

        for (var i = 0; i < liste.length; i++)
        {
            var o = liste[i];

            try
            {
                var st = o.getStates();

                // Eski dönemden kalan (ör. oyundan çıkmış oyuncunun) kaydı temizle
                if (sayi(st, "mh_ep") !== epoch)
                {
                    gecmisiTemizle(st);
                    st.setNumber("mh_ep", epoch);
                }

                // Script 2 şu an geri sarıyorsa bu oyuncuyu kaydetme
                if (sayi(st, "mh_geri") === 1) continue;

                var simdi = morphMetni(o);

                if (!st.has("mh_son") || String(st.getString("mh_son")) !== simdi)
                {
                    gecmisEkle(st, simdi);
                }
            }
            catch (e1) {}
        }
    }
    catch (err)
    {
        mappet.getLogger().error("morph_kayit hata: " + err);
    }

    // Planlama basarisiz olduysa (ornegin baglam gecersizse) tekrar dene: sunucu uzerinden yeni baglamla
    if (!planli)
    {
        try
        {
            mappet.getServer().scheduleScript(KONTROL_TICK, function (ctx)
            {
                dongu(ctx, kimlik);
            });
        }
        catch (e2) {}
    }
}
```
