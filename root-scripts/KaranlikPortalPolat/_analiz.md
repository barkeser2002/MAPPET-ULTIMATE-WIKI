# KaranlikPortalPolat.js — analiz

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Menüden bir yer seçilince oyuncunun üstünde dönen bir portal görseli açılır ve oyuncu portala değdiği anda butonun komutu çalışır. Varış yerinde aynı portal görsel olarak açılır ve oyuncu içinden süzülerek iner. Sohbete `portal! isim` yazmak da portal açar.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [chat()](chat.md): sohbet tetikleyicisi; `portal!` komutunu yakalar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
Dosyada açıklamalı 42 ayar var; ilk 14 tanesi:
- `SHIFT_GEREKLI` (`false`): false: script açılınca menü (Düzenle dahil) HER ZAMAN gelir, shift gerekmez
- `MAKS_BUTON` (`12`): menüdeki en fazla buton (hazır + özel)
- `SAHIP_ADI` (`"OyuncuAdi"`): Düzenleme yetkisi olan kişi (büyük/küçük harf fark etmez). Boş bırakma!
- `YETKILILER` (`[]`): Sahibin yanında düzenleme yetkisi verdiğin diğer oyuncular. Örn: ["Ali", "Veli"]
- `KISISEL_MAKS` (`6`): her oyuncu en fazla kaç kişisel buton ekleyebilir
- `PORTAL_SURE` (`600`): hedef portalı kaç tick açık kalsın (20 tick = 1 sn)
- `TEMAS_YARICAP` (`1.6`): portalın yatay temas yarıçapı (blok)
- `TEMAS_DIKEY` (`0.6`): portal yüksekliğine ne kadar yakınken "değdi" sayılsın
- `DURATION` (`300`): shift'siz (sadece görsel) efekt kaç tick sürsün
- `VARIS_PORTALI` (`true`): true: vardığın yerde aynı portal görsel olarak açılır
- `VARIS_PORTAL_SURE` (`200`): varış portalı kaç tick açık kalsın (200 = 10 sn)
- `VARIS_USTU` (`5`): varış portalı kafanın kaç blok ÜSTÜNDE olsun (yerde istersen -1.7)
- `VARIS_BEKLEME_TICK` (`5`): ışınlanmanın olup olmadığı kaç tick'te bir kontrol edilsin
