# amasyalimentalhistory.js — ekranAyar() (satır 1912)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranAyar.md)

```javascript
    kart(B, CX, 160, 176, 84, "SİNEMATİK MOD", C_CYAN);
    yazi(B, "§7Film ekranındaki 'Sinema' butonu sahneleri ekranda başlık olarak oynatır.", CX + 10, 174, 162, 30);
    dugme(B, yansit ? "Çevreye Yansıt: AÇIK" : "Çevreye Yansıt: KAPALI", "a_yansit", CX + 8, 208, 160, 16, yansit ? C_YESIL : C_DUGME, "Açıkken yakındaki oyuncular da sahneleri sohbetten görür");

    kart(B, CX + 182, 36, 180, 100, "MAKİNE GÜCÜ", C_MOR);
    yazi(B, "§7Seviye: §d" + makineSeviyesi(c) + " §8/ 3\n§7Okuyabildiği gizlilik: §f" + GIZLILIK[makineSeviyesi(c)] + "\n§7Tarama hızı: §f" + ilerlemeHizi(makineSeviyesi(c)) + "x\n§8Zihin kalkanı bu seviyeden düşülür.", CX + 190, 50, 168, 50);

    if (sahip) dugme(B, "Seviyeyi Değiştir (" + makineSeviyesi(c) + ")", "a_seviye", CX + 190, 108, 164, 16, C_MOR);

    var sk = Number(SS(c).getNumber("mh_sohbet_kapali")) !== 1 && AYAR.sohbetKaydi;

    kart(B, CX + 182, 140, 180, 104, "KAYIT & GİZLİLİK", C_CYAN);
    yazi(B, "§7Sohbet kaydı: " + (sk ? "§aAçık" : "§cKapalı") + "\n§7Direnç: " + (AYAR.direnc ? "§aAçık" : "§cKapalı"), CX + 190, 154, 168, 26);

    if (sahip)
    {
        dugme(B, sk ? "Sohbet Kaydını Kapat" : "Sohbet Kaydını Aç", "a_sohbet", CX + 190, 184, 164, 16, sk ? C_DUGME : C_YESIL);

        var onay = Number(st.getNumber("mh_onay")) > simdi();

        kutu(B, "f_sil", CX + 190, 206, 100, 16);
        dugme(B, onay ? "Emin misin?" : "Kaydı Sil", "a_sil", CX + 294, 206, 62, 16, onay ? C_KIRMIZI : 0x5a2a2a, "Oyuncunun tüm hayat kaydını ve anılarını siler");
        etiket(B, "§8Oyuncu adı yaz → Kaydı Sil (2 adım)", CX + 190, 226, 168, C_YAZI);
    }
}
```
