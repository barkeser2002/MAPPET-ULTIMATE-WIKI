# jumpscares.js — analiz

[← jumpscares.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Bakış yönünün 15 derece çevresinde açısı en yakın oyuncu ya da NPC bulunur ve `mp event trigger` komutuyla olay çalıştırılır. Olay adını değiştirerek herhangi bir olayı uzaktan tetikleyebilirsiniz.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- Tetiklediği `ncotirkontrol` olayı sunucuda tanımlı olmalıdır.
- Menzildeki NPC'ler de seçilir, ama komuta kimlik yerine ad gönderilir; komut adla oyuncu aradığı için NPC'lerde olay çalışmayabilir. NPC için `getName()` yerine `getUniqueId()` deneyin.

## İlgili rehberler
- [Bakış konisi: açıyla hedef seçme](../../rehberler/hedefleme/bakis-konisi.md)
