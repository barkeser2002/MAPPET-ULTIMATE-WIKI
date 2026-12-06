# Çalışma İ6: Kayıt biçimini değiştirme: veri göçü

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](veri-gocu-2.md)

**Düzey:** ileri · **Süre:** 45 dk · **Önce oku:** [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md), [büyük veri](../../rehberler/sistemler/buyuk-veri.md), [hata yakalama](../../rehberler/temeller/hata-yakalama.md)

## Görev

Sunucu bir süredir açık ve oyuncuların parası ile seviyesi iki ayrı state anahtarında duruyor: `para`, `seviye`. Sistemi tek bir JSON profile taşıyacaksın:

- Yeni biçim: `profil` anahtarında `{ surum, para, seviye, rozetler }`.
- Eski kaydı olan oyuncu hiçbir şey kaybetmesin. Göç, oyuncu ilk işlem yaptığında kendiliğinden olsun; bütün oyuncuları gezen bir "dönüştürme scripti" olmasın.
- İleride profile yeni alan eklendiğinde eski profiller çökmesin; eksik alan varsayılanla dolsun.
- JSON bozuksa oyuncunun verisi sessizce sıfırlanmasın: bozuk metin başka bir anahtara yedeklensin ve kayda geçsin.

## İpuçları

- Bütün okumalar tek fonksiyondan geçsin: `profilOku(p)` her zaman eksiksiz ve güncel biçimde bir nesne döndürsün.
- Göçü okuma yapar, yazma tamamlar: eski anahtarlar ancak yeni profil yazıldıktan sonra silinir.
- "Alan var mı" yetmez; türü de doğru mu diye bak.
