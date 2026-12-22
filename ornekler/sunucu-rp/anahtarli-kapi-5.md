# Örnek: Anahtarlı kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](anahtarli-kapi-4.md)

## Kod (devam)

```javascript
function anahtarVer(p, no, yer)
{
    var e = mappet.createItem("minecraft:tripwire_hook", 1), d = e.getData();

    d.setString("RpAnahtar", no);
    e.setData(d);
    e.setDisplayName("§eKapı anahtarı");
    e.addLore("§7Konum: " + yer.split(":")[1]);
    p.giveItem(e, true, true);
}
```

## Ayarlar

- `KOPYA_UCRETI`: `!anahtar` komutunun ücreti.
- `KAPI`: hangi blokların kilitlenebileceği. Demir kapı da kilitlenir ama oyun onu elle açtırmaz, anahtar da açmaz.
- `KAYIT`: kilitlerin tutulduğu sunucu state'i.

## Nasıl çalışır

- Kilit, kapının alt yarısının konumuna yazılır. Üst yarının meta değeri 8 ve üstüdür; oraya tıklanınca `kapiAnahtari` bir blok aşağıyı kullanır.
- Anahtar, NBT'sinde `RpAnahtar` numarası olan bir tuzak teli kancasıdır. Kilit kaldırılıp yeniden takılınca numara değişir ve eski anahtarlar işe yaramaz.
- Kapının altındaki blok da korunur, çünkü o kırılınca kapı düşer. Patlamada kırılan kapının kilit kaydı kalır; yerine yeni kapı konunca sahibi ya da yetkili `!kilitac` ile kaldırır.
- `tazele`, engellenen tıklamadan sonra kapı oyuncuya açık görünmesin diye alt yarıyı yeniden yollar.

## Geliştirme fikirleri

- Yalnız kendi arsasındaki kapıyı kilitletmek için `rp_arsalar` kaydına bak.
- `polis` mesleğine kilidi açan bir maymuncuk eşyası ver.

## İlgili sayfalar

- [Bakılan bloğu bulma](../../rehberler/hedefleme/bakilan-blok.md)
- [Eşya oluşturma](../../rehberler/envanter/esya-olusturma.md)
- [Şifreli kapı](sifreli-kapi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
