# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 9/10 · [önceki](_analiz-8.md) · [sonraki](_analiz-10.md)

## Fonksiyon haritası (2/3): poz ve anahtar kare
- [eslestir()](eslestir.md): `{` için eşleşen `}` konumunu bulur
- [ustSeviyeBol()](ustSeviyeBol.md): en dış düzeydeki virgüllerden böler
- [sayiDizisi()](sayiDizisi.md): `"1.0f,2.0f"` metnini sayı dizisine çevirir
- [uzuvAyristir()](uzuvAyristir.md): bir uzvun `P`, `R`, `S` ve diğer alanlarını ayırır
- [poseAyir()](poseAyir.md): SNBT içinden `CustomPose` bloğunu ve uzuvlarını çıkarır
- [varsayilanBaz()](varsayilanBaz.md): `CustomPose` yoksa Alex/Steve ölçüleriyle taban kurar
- [tabanHazirla()](tabanHazirla.md): ikisinden uygun olanı seçer
- [bosPoz()](bosPoz.md), [pozKarisim()](pozKarisim.md): sıfır poz, iki poz arası karışım
- [sayilar()](sayilar.md): sayıları 0.25 adımına yuvarlayıp `1.50f` biçiminde yazar
- [uzuvDonusum()](uzuvDonusum.md): poz parametrelerini uzuv dönüşlerine eşler
- [nbtUret()](nbtUret.md): taban + poz → yeni morph SNBT'si
- [morphMetni()](morphMetni.md), [morphUygula()](morphUygula.md): morph'u metne çevirir / metinden uygular
- [pozUret()](pozUret.md): adlı poz + modülatör → parametreler
- [KF()](KF.md): anahtar kare kaydı
- [KEY_E()](KEY_E.md), [KEY_T()](KEY_T.md): başlatanın ve hedefin anahtar kareleri
- [ease()](ease.md), [kareHesapla()](kareHesapla.md): geçiş eğrisi, o tick'in ara değeri
