# Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](dogrulanmis-client.md) · [sonraki](dogrulanmis-client-3.md)

| Adım | Ne olur |
|---|---|
| Yoklama | Oturum boyunca belirli aralıkla (ClientRecheck) yeni nonce'lu bir yoklama gider; client oturum anahtarından üretilen yanıtı döner. |
| Çıkış | Oyuncu çıkınca oturum, dogrulama kaydı ve zamanlama bellekten silinir. Kalıcı "doğrulandı" kaydı tutulmaz. |

## Yaptırım yok (yalnız log) ilkesi

- Başarısız el sıkışma, jar uyuşmazlığı, yeni cihaz, yabancı adres ve yanıtsızlık **oyuncuyu atmaz, işlemi engellemez**.
- Her olay: konsola `[Mappet-Link] <oyuncu>: ...` satırı ve `ClientVerification.report` ile dinleyiciye bildirim olarak gider.
- Yanıt vermeyen oyuncuya oturum başına bir kez bildirim yapılır (`LinkServer` içinde `Entry.reported`).
- Client tarafında uyuşmazlık da yalnız oyuncuya mesaj olarak gösterilir; oturum açılmaz ama oyun devam eder.
- Oturum ve bildirim durumu yalnızca bellektedir.

## Nasıl kullanılır (sunucu sahibi)

1. Sunucu dedicated olarak çalışmalıdır (`SecureLinkServer.start`, `dedicated` değilse kapalı kalır).
2. Ayarları `config/mappet_security.json` içindeki `Hardening` bölümünden değiştirin (aşağıdaki tablo). Sunucu kapalıyken düzenlemek en güvenli yoldur.
3. Açılışta konsolda şu satırlar görülür:
   - `[Mappet-Link] Guvenli baglanti acik. Sunucu parmak izi: ...` (kimlik hazır)
   - `[Mappet-Link] Guvenli baglanti kapali (...)` (kapalıysa sebebi yazar)
   - `[Mappet-Link] Sunucu kendi Mappet jar'ini bulamadi; ...` (geliştirme ortamında, jar karşılaştırması yapılmaz)
4. Oyuncu bağlandığında konsolda `[Mappet-Link] <ad>: guvenli baglanti kuruldu (ECDH|RSA, cihaz ..., adres ...)` görünür.
5. Olaylar için bir dinleyici kaydedebilirsiniz (aşağıda "Dış eklentiye dinleyici").
