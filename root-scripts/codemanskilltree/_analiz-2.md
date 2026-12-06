# codemanskilltree.js — analiz

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Ayarlar: `CFG`
- `yoneticiler`: puan verip sıfırlayabilecek oyuncu adları. Wikideki kopyada adlar yer tutucuyla değiştirildi; kendi adını yazman gerekir.
- `baslangicPuan`, `iadeAcik`, `iadeOrani`: başlangıç puanı ve puan iadesi.
- `kuvvetHasar` (3), `hizEsik`, `hizSeviyeBonus` (0.02): kuvvet ve çeviklik toplamlarının hasara ve hıza çevrilmesi.
- `bakimAraligi` (40 tick), `efektSuresi` (600 tick), `efektYenile` (10000 ms): bakım döngüsü ve iksir yenileme.
- `hudSahne` ve `hud...` sıraları: menü açıkken arka planda oynayan HUD sahnesi ve parçaları. `hudSahne` boşsa HUD kullanılmaz.
- `dokular`, `doku`: resimli görünüm ve dokuların alındığı adres. `dokular` kapalıyken panel yalnızca dikdörtgen ve piksel ikonla çizilir.
- `karakter`, `karakterKamera`: sol sütundaki morph önizlemesi.
- `ortamSes`, `fisilti`, `sesler`: menü sesleri.

## Düğümler
[dugumEkle()](dugumEkle.md) üç yapıyı birlikte doldurur: `SKILLS` (sıralı liste), `BYID` (kimlikten düğüme) ve `EDGES` (çizgiler). Dallar `DAL_VERI` içindeki satırlardan döngüyle üretilir; kimlik dal kısaltması ile kademedir (`kuv3`). Her kademe bir öncekine bağlıdır; 8. ve 9. kademe ayrıca sıradaki dalın 6. ve 7. kademesini ister. Üst düğümler `UST_VERI` içindedir; zirve beş kadim mührün hepsini ister.
