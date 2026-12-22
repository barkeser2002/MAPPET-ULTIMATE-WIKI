# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](aksiyon-6.md) · [sonraki](aksiyon-8.md)

```javascript
        st.setNumber("mh_onay2", 0);
        aniSil(c, had, hedefAni.id);
        st.setString("mhs_q_mud", "");
        denetimEkle(c, self, had, "Anı silindi: " + kisalt(hedefAni.baslik, 30));

        return "§aAnı silindi.";
    }

    // ---------- Makine ayarları (sahipler) ----------
    if (id === "a_op_ver" || id === "a_op_al" || id === "a_seviye" || id === "a_sohbet" || id === "a_sil")
    {
        if (!sahipMi(p)) return "§cBu işlem sadece makine sahipleri içindir.";
        if ((id === "a_op_ver" || id === "a_op_al") && !AYAR.operatorYonetimi) return "§cOperatör yönetimi kapalı (AYAR.operatorYonetimi = false). Makineyi sadece sahipler kullanır.";

        if (id === "a_seviye")
        {
            var yeni = (makineSeviyesi(c) % 3) + 1;

            SS(c).setNumber("mh_seviye", yeni);
            denetimEkle(c, self, "-", "Makine seviyesi " + yeni);

            return "§aMakine seviyesi: " + yeni + " (" + GIZLILIK[yeni] + ")";
        }

        if (id === "a_sohbet")
        {
            var kapali = Number(SS(c).getNumber("mh_sohbet_kapali")) === 1;

            SS(c).setNumber("mh_sohbet_kapali", kapali ? 0 : 1);

            return "§aSohbet kaydı " + (kapali ? "açıldı." : "kapatıldı.");
        }

        if (id === "a_sil")
        {
            var sad = temiz(v("f_sil"), 16);

            if (!/^[A-Za-z0-9_]{1,16}$/.test(sad)) return "§cGeçerli bir oyuncu adı yaz.";

            if (Number(st.getNumber("mh_onay")) < simdi() || metin(st.getString("mh_onay_ad")) !== lc(sad))
            {
                st.setNumber("mh_onay", simdi() + 8000);
                st.setString("mh_onay_ad", lc(sad));
```
