# codemanmarketyonetimpaneli.js — analiz

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
[codemanmarket.js](../codemanmarket/index.md) dükkânının yönetim paneli. Yetkili oyuncu elindeki eşyayı bir yuvaya koyar, fiyatını ve stoğunu butonlarla ayarlar. Her değişiklik anında kaydedilir.

## Giriş noktaları
- [main()](main.md): paneli açar; yetkisi olmayana açmaz.
- [yonetimHandler()](yonetimHandler.md): bütün butonlar.

## Ayarlar
- `PANEL_CFG.kayitAnahtari`: dükkânla ortak sunucu state anahtarı.
- `PANEL_CFG.varsayilanFiyat` (10), `varsayilanStok` (3): yeni konan ürünün başlangıç değerleri.
- `YETKILILER`: OP olmadığı halde paneli kullanabilecek oyuncu adları (dosyada boş).
- `BTN`: buton tablosu. Fiyat için `+1 +5 +10 -1 -5 =10`, stok için `+1 +3 +5 -1 -3 =3`; `=` ile başlayan değer doğrudan atanır.

## Nasıl çalışır
1. [yetkiliMi()](yetkiliMi.md) önce `YETKILILER` listesine, sonra oyuncunun komut yetkisine bakar: Minecraft oyuncu nesnesinde `canUseCommand(2, "mp")`, karışık adlı sürümde `func_70003_b`.
2. Yetki yalnızca açılışta değil her tıklamada denetlenir; yetkisi alınan oyuncunun açık paneli kapanır.
3. "Eldeki itemi koy": [eldekiItem()](eldekiItem.md) ana eldeki eşyanın kimliğini, adını, adedini, metasını ve tam NBT metnini (`it.serialize().stringify()`) alır. Büyü, ad ve açıklama bu sayede aynen korunur.
4. Fiyat ve stok butonları `BTN_ID` tablosundan bulunur; `tur` alanı hangi değerin değişeceğini, `deger` ne kadar değişeceğini söyler.
5. Her işlem [veriKaydet()](veriKaydet.md) ile hemen yazılır, sonuç durum satırında gösterilir ve [guncelle()](guncelle.md) değişen katmanı yeniler.
