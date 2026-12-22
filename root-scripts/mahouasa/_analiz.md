# mahouasa.js — analiz

[← mahouasa.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Bakış yönünde yarım blokluk adımlarla ilerlenir ve hava olmayan ilk bloğun üstü hedef nokta sayılır; ot ve su da blok sayılır. Blok bulunmazsa menzilin sonu (30 blok) kullanılır.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
- `MENZIL` (`30`): hedef nokta ne kadar mesafeye kadar aranacak (blok)
- `ALAN_YARICAP` (`5`): hedef noktadan her yone kac blok

## Dikkat
- `VoidlarSpine` olayı sunucuda tanımlı olmalıdır; `mp event trigger` satırında kendi olayınızı yazabilirsiniz.
- Menzildeki NPC'ler de seçilir, ama komuta kimlik yerine ad gönderilir; komut adla oyuncu aradığı için NPC'lerde olay çalışmayabilir. NPC için `getName()` yerine `getUniqueId()` deneyin.

## İlgili rehberler
- [Bakılan bloğu ve boş noktayı bulma](../../rehberler/hedefleme/bakilan-blok.md)
