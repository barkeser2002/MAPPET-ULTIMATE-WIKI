# itaatamasyali.js — üst seviye kod

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var TUTMA_ARALIK = 2;            // Egik beklerken kac tickte bir yeniden sabitlensin
var BEKLEME_MS = 1000;           // Art arda basmayi engelleyen bekleme (ms)
var HATA_AYIKLA = false;         // true: hangi yontemin calistigini sana yazar
// ---- GOVDE EGME AYARLARI ----
var GOVDE_EGIL = true;           // true: kafayla birlikte govde de egilsin
var POZ_ADI = "sneaking";        // Blockbuster modelindeki pose adi (panelden de secilebilir)
var YEDEK_MORPH_KULLAN = true;   // Hedefin morph'u yoksa yedek morph ile poz verilsin mi?
var YEDEK_MORPH = "{Name:\"blockbuster.alex\"}";   // Morph'u olmayan oyuncular icin yedek model
var POZ_KONTROL_TICK = 40;       // Egik beklerken pozun bozulup bozulmadigi kac tickte bir kontrol edilsin
// ---- YENI VARSAYILANLAR (panelden degisir) ----
var HAREKET_KILIDI = true;       // Egik oyuncu yerinden kipirdayamasin
var EFEKTLER = true;             // Altin halka / sesler (yazi degil, sadece gorsel)
var HEDEFE_BILDIR = false;       // Hedefe ekran basligi gonder (varsayilan: hicbir yazi yok)
var OTO_SURE = 0;                // Otomatik kalkma suresi (sn). 0 = sen kaldirana kadar
var SHIFT_PANEL = true;          // SHIFT basiliyken main paneli acsin
var K_AKTIF = "itaat_aktif";     // Oyuncu state: kafa egik mi (1/0)
var K_LOOP = "itaat_loop";       // Oyuncu state: animasyon kimligi
var K_PITCH = "itaat_pitch";     // Oyuncu state: su anki pitch
var K_PITCH0 = "itaat_pitch0";   // Oyuncu state: egilmeden onceki pitch
var K_YAW = "itaat_yaw";         // Oyuncu state: sabitlenen yaw
var K_PX = "itaat_px";           // Oyuncu state: sabitlenen konum
var K_PY = "itaat_py";
var K_PZ = "itaat_pz";
var K_SON = "itaat_son";         // Oyuncu state: son kullanim zamani
```
