# Kod okuma K7: Kaybolma (spectator-auto20s.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](kaybolma.md) · [sonraki](kaybolma-3.md)

## Cevaplar

1. Tersini: eğilerek sağ tık menüyü açar, normal sağ tık başlatır. `main` içindeki yorum doğru, dosya başındaki eski kalmış. Ders açık: yorum ile kod çelişirse kod haklıdır.
2. İki yerde yazılıyor (başta 1, sonda 0), hiçbir yerde okunmuyor. Çift başlatmayı önlemek için konmuş ama denetimi unutulmuş bir bayraktır.
3. İzleyici kipinde eşya kullanılamadığı için eşyayla bu durum oluşmaz; komutla ya da komut bloğuyla oluşur. Aksiyon çubuğunda iki sayaç sırayla görünür, çünkü iki döngü vardır. `remaining` her `beginEffect` çağrısında yeniden oluşur; her döngü kendi kapanışındakini azaltır. Birincisi 20. saniyede oyuncuyu hayatta kalmaya döndürür, ikincisi 5 saniye daha sayar ve bitişi bir kez daha oynatır.
4. Hayatta kalma: `setGameMode(0)` sabit yazılmış. Önceki kip hiçbir yerde saklanmıyor.
5. Oyuncu bir daha girdiğinde izleyici kipinde kalır, kendisi çıkamaz. Kip oyuncunun kaydına yazılmıştır, geri çeviren döngü ise eski oyuncu nesnesine bağlıdır. `if (!pp)` yalnızca nesne hiç yoksa işe yarar; çıkmış oyuncunun eski nesnesi `null` değildir ([H9](../hata-avi/bayat-oyuncu.md)).
6. Bu yöntem Mappet oyuncusunda yoktur; çağrı her saniye hata verir ve `catch` içindeki `sendActionBar` çalışır. Ekranda görünen odur. İlk satır silinirse hiçbir şey değişmez.
7. Oyuncu taşın içinde hayatta kalmaya döner ve boğulmaya başlar; havadaysa düşer. Script dönüş yerini denetlemiyor.
