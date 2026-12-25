# SSS: Script çalışmıyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](script-calismiyor-2.md)

## Scripti çalıştırıyorum, hiçbir şey olmuyor

Önce hatayı görünür yap: sohbete `/mp script exec @s ad` yaz (`ad` yerine scriptin adı, `.js` olmadan). Komut, script hata verirse satır ve sütun numarasıyla birlikte sohbete yazar. Sonra sırayla bak:

1. Hata "Expected ... but found ..." diyorsa dosya hiç yüklenmemiştir: yeni JavaScript yazımı kullanılmıştır ([ES5 karşılıkları](../kopya-kagidi/es5-karsiliklari.md), [hata avı H1](../calismalar/hata-avi/es6-sozdizimi.md)).
2. Hata "missing or has no main function" diyorsa çağrılan fonksiyon dosyada yoktur ya da dosya yazım hatası yüzünden yüklenememiştir; `/mp script errors <ad>` asıl hatayı gösterir. 1.3.38'den eski sürümlerde bir çağrı boş değer aldığında da aynı mesaj çıkar ([yanıltan mesaj](hata-mesajlari-2.md)); yenisinde o hata "scripti hata verdi" diye yazılır. Tetikleyicide fonksiyon adı boşsa `main` aranır.
3. Hata yoksa önce adı denetle: olmayan script adında komut uyarı vermez. Ad doğruysa script erken çıkıyordur; en sık neden baştaki `if (!p || !p.isPlayer()) return;` satırıdır: subject sen değilsin ([hata avı H2](../calismalar/hata-avi/ozne-yok.md)).
4. Hâlâ bulamadıysan fonksiyonun ilk satırına `c.send("buradayım");` koy ve satırı adım adım aşağı taşı. Mesajın çıkmadığı yer sorunun yeridir.

Hata mesajlarının anlamı: [hata mesajları](hata-mesajlari.md).

## Komutla çalışıyor ama tetikleyiciden çalışmıyor

Komutla çalıştırınca subject sensin. Tetikleyicide subject başkası olabilir: hasar tetikleyicisinde hasar alan, NPC tetikleyicisinde NPC, sunucu tick'inde hiç kimse. Kimin geldiği: [olay nesnesi](../kopya-kagidi/olay-nesnesi.md). Tetikleyicide hatanın ayrıntısı sohbete değil Mappet günlüğüne yazılır; son hatalar: `/mp script errors <ad>`.
