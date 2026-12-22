# Örnek: Rapor sistemi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](rapor-sistemi-4.md)

## Ayarlar

- `ARA_MS`: aynı oyuncunun iki raporu arasındaki en az süre, milisaniye.
- `EN_COK`: saklanan rapor sayısı. Dolunca en eski rapor silinir.

## Nasıl çalışır

- Yetki hem `main` hem `handler` içinde sınanır. `main` yalnız ekranı açarken çalışır; her düğme `handler` fonksiyonunu ayrıca çağırır ve o arada yetki alınmış olabilir. Düğmeyi gizlemek de yetmez, çünkü değiştirilmiş bir istemci görünmeyen düğmenin adını gönderebilir.
- Ekran açıkken başka bir yetkili rapor kapatabilir ve sıralar kayar. Bu yüzden sıra değil, rapor numarası (`no`) karşılaştırılır. Silinmiş rapora basılırsa liste yenilenir.
- Listede hiçbir şey seçili değilken de `liste.index` 0 gelir. Script seçili metnin boş olup olmadığına bakmasaydı, seçim yapmadan basılan "Çözüldü, sil" ilk raporu silerdi.

## Geliştirme fikirleri

- Kapatılan raporu silmek yerine kapatan yetkiliyle birlikte ikinci bir listeye taşı.
- Yetkili sunucuya girince bekleyen rapor sayısını `player_login` tetikleyicisinde bildir.

## İlgili sayfalar

- [Bileşenler](../../rehberler/arayuz/bilesenler.md)
- [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)
- [İzleme modu](izleme-modu.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
