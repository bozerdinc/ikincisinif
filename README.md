# English Classroom — Grade 2 / Classroom Life

2. sınıf öğrencileri için renkli, sesli, dokunmatik uyumlu İngilizce uygulaması.

## Çalıştırma

ZIP arşivini bir klasöre çıkarın. `index.html` dosyasını Chrome veya Edge ile açın. Kurulum, hesap veya sunucu gerekmez.

## GitHub Pages
1. GitHub'da yeni bir repository açın (ör. `english-classroom`).
2. Arşivden çıkan **index.html, style.css, app.js, assets/** ve README.md dosyalarını repository'nin kök dizinine yükleyin (klasörün kendisini değil, içindekileri).
3. Repository > Settings > Pages > Build and deployment bölümünde "Deploy from a branch" seçin.
4. Branch: main, Folder: /(root) → Save. GitHub'ın verdiği site adresini açın.

## İçerik
- 21 kelime ve 35 sınıf cümlesi, 1–20 sayıları ve 10 renk; Türkçe anlamlarıyla.
- Dinleme ve yavaş dinleme düğmeleri.
- Karıştırılabilir görsel tekrar kartları.
- 20 soruluk test (her soru 5 puan); doğru/yanlış açıklaması ve yanlış yapılan soruların tekrarı.
- 5 cümle sıralama, 3 boşluk doldurma, 8 toplama–İngilizce sayı eşleştirme, sınıf oluşturma.
- En yüksek test puanı sadece kullanılan tarayıcıda saklanır, sunucuya veri gönderilmez.

## Ses — V3 British English
Bu sürüm MP3 yerine cihazın Web Speech API seslerini kullanır. **Yalnızca English (United Kingdom / en-GB) sesleri** görüntülenir ve kullanılır. Amerikan İngilizcesine otomatik geçilmez.

1. Üstteki Ses ayarları düğmesine dokunun.
2. Cihazın tarayıcıya sunduğu İngiliz (UK) sesleri arasından bir ses seçin.
3. Normal ve yavaş hızları ayrı ayrı ayarlayın. Tercihler tarayıcıda saklanır.
4. Clock, It is a clock ve class/close/clock testleriyle sesi karşılaştırın. Cambridge sözlükteki UK telaffuzu bağlantısından referans alabilirsiniz.
5. Ses yoksa Sesleri yenile düğmesini kullanın. Cihazın metin okuma ayarlarından İngiliz (UK) sesi yükleyin, tarayıcıyı yeniden açın.

- Android / Samsung: Ayarlar'da “Metin okuma” arayın. Google veya Samsung motorunda English (United Kingdom) ses verisini seçin.
- iOS / iPadOS: Ayarlar → Erişilebilirlik → Okuma ve Konuşma / Seslendirilen İçerik → Sesler → İngilizce → Birleşik Krallık.
- Windows: Ayarlar → Zaman ve dil → Konuşma → Sesleri yönet → Ses ekle → English (United Kingdom).

Mevcut ve indirilen seslerin tarayıcıya açılması cihaz, işletim sistemi ve tarayıcıya bağlıdır. Uygulama tarayıcının sunmadığı bir sesi zorla oluşturamaz. Bazı sesler internet gerektirebilir. Bu sürüm mikrofonla telaffuz puanlamaz.

V2'den geçiş: Yeni index.html, app.js ve style.css ile mevcut dosyaları değiştirin. assets/classroom-atlas.png görselini koruyun. Eski audio-map.js ve assets/audio klasörü artık kullanılmaz, isterseniz silebilirsiniz.

## Görseller ve kaynak içerik
Kullanıcının sunduğu Classroom Life çalışma sayfalarındaki konular ve ders kitabı sayfalarındaki etkinlikler dijital çalışma biçimine uyarlanmıştır. Sınıf nesneleri ve eylemleri özgün renkli eğitim çizimleri olarak yeniden oluşturulmuştur; taranmış sayfalar, isimler ve öğrenci numarası pakete dahil değildir. Sayma sorularında çizimler gruplar halinde gösterilir. Bazı seçenekler resimlerin anlaşılabilirliği ve doğal İngilizce kullanımı için uyarlanmıştır.

## V4 — Unit 3: Personal Life (yeni)
Classroom Life bölümü ve UK ses ayarları korunmuştur. Ana sayfadaki **Personal Life** kartından ikinci çalışma alanını açabilirsiniz.

- **Öğren:** 117 sesli öğrenme kartı (vücut ve yüz, kıyafetler, hava durumu, haftanın günleri, görünüş, E–J harfleri ve örnekleri, yaş/doğum günü, renkler, cümleler ve öğretmen komutları).
- **Dinle & seç:** Her kategori için rastgele görsel eşleştirme; yazıyı isterse sonradan gösterme.
- **Hareketler:** 12 sesli komutla doğru hareketi bulma.
- **Yaz & boya:** Vücut/kıyafet görselini dokunmatik/ fareyle boyama, kesikli harflerin üzerinden geçme ve kelimeyi yazıp kontrol etme. Gün adları da yazılabilir.
- **Cümleler:** 22 görsel/gramer sorusu ve 8 cümle sıralama etkinliği; I've got, he/she has got, Yes/No, weather/day/age.
- **Hikâye:** 4 kısa özgün sesli diyalog, her diyalog sonrası anlama sorusu.
- **Kuklam:** Yaş, saç, göz, kıyafet, aksesuar seçerek İngilizce tanıtımını oluşturma.
- **Test:** 25 rastgele karışık soru, 100 üzerinden puan; en iyi puan cihazda tutulur.

Yeni çizimler: assets/body-atlas.png ve assets/personal-atlas.png. Bunlar gönderilen sayfalardaki konular için oluşturulmuş özgün çizimlerdir. PDF'deki QR kodlu video ve dinleme kayıtları dahil edilmemiştir; bunlar bağımsız etkileşimli sesli etkinliklere uyarlanmıştır. Öğrenci fotoğrafları, taramalar ve kişisel bilgiler paket içinde yer almaz.

### GitHub V3 → V4 güncelleme
ZIP içindeki **index.html, style.css, app.js, personal.js, assets/** ve README.md dosyalarını mevcut repository'nin kök dizinine yükleyin. Yeni iki görseli assets altında tutun. Sesler V3'teki gibi yalnızca en-GB cihaz seslerinden seçilir. Eski MP3 dosyaları gerekmez.
