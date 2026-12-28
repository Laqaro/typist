<p align="center"><img src="logo/typist-logo-toon.svg" alt="typ.ist" width="420"></p>

<h3 align="center">Typing gone wrong.</h3>

<p align="center">Tarayıcıda çalışan, roguelike bir yazma oyunu.<br>Canavarın üstündeki kelimeyi yaz, yoksa sen yem olursun.</p>

<p align="center">
  <a href="tanitim/typist-izle.mp4?raw=true"><img src="tanitim/typist-tanitim.webp" alt="Oyundan kısa sahneler: menüler, altı yetenek, gezegenler, yolculuklar ve on dört boss" width="720"></a>
</p>

<p align="center">Tanıtımın sesli hâlini indir: <a href="tanitim/typist-izle.mp4?raw=true"><b>8 MB</b></a> · <a href="tanitim/typist-tanitim.mp4?raw=true"><b>yüksek kalite, 26 MB</b></a></p>

> **Sürüm 1.0.0**

## Oyunda ne var?

- **14 boss, 14 gezegen:** Her beşinci gezegenin kendi hükümdarı var. Her birinin girişi, saldırıları, dövüş kuralı ve ölümü farklı.
- **200'den fazla canavar:** Şeker, kütüphane, bataklık, çamaşırhane, lunapark gibi gezegenlerin kendi sakinleri.
- **34 yolculuk:** Gezegenler arasında kâğıt ejderhaya, balinaya ya da biraz fazla kaçırmış Noel Baba'nın trenine binersin.
- **32 kalıcı güç:** Her boss'tan sonra birini seçersin. Vampir Dişi, Yedek Kafa, Kemirilmiş Silgi, Kiralık Seyirci...
- **Warden:** Çok hata yaparsan yürüyerek gelir. Pazarlık etmez.
- **Müzik ve sesler:** Hepsi kodla üretilir, ses dosyası yoktur.

### 6 yetenek

| Tuş | Yetenek | Ne yapar? |
|---|---|---|
| `1` | Zaman Kilidi | Ekranı 5 saniye dondurur |
| `2` | UFO Kaçırması | Kilitlendiğin canavarı ve çevresindekileri kaçırır |
| `3` | Yerçekimi Dalgası | Tüm canavarları geri iter |
| `4` | Portal Süpürgesi | Ekrandaki düşman büyülerini siler |
| `5` | Meteor | Yolundaki canavarları ezip geçer |
| `6` | Yıldırım | 14 saniye boyunca her ölüm yakındaki 2 canavara sıçrar |

### 4 mod, 10 dil

- **Klasik:** Seçtiğin dilde kelimeler
- **Dil öğren:** Bildiğin dildeki kelimeyi görür, öğrendiğin dildeki karşılığını yazarsın
- **Konu paketi:** Yazılım terimleri, IELTS / YDS akademik kelimeler
- **Kısa metin:** Atasözleri ve cümleler

Türkçe, English, Deutsch, Español, Français, Italiano, Português, Nederlands, Polski, Русский

## Çalıştırma

Kurulum gerekmez. Depoyu indirip `index.html` dosyasını tarayıcıda aç. Fiziksel klavye ister; telefon ve tablette henüz oynanamaz.

| Tuş | İşlev |
|---|---|
| Harfler | Hedefe kilitlen ve yaz |
| `1`–`6` | Yetenekler (ayarlardan değiştirilebilir) |
| `Esc` | Hedefi bırak / duraklat |
| `1` `2` `3` | Boss'tan sonra güç seç |
| `Enter` | Menüde ilerle, oyun sonunda yeniden başla |

## Kaynak kod

Çizimlerin ve seslerin kodu `canavar/` ve `dunya/` klasörlerinde. Değiştirdikten sonra `node canavar/insa.js` komutu hepsini `index.html` içine yerleştirir.

## 1.0.0'da yenilenenler

- Bütün çizimler, animasyonlar, müzikler ve sesler baştan yapıldı
- Kat ve odaların yerini gezegenler ve aralarındaki yolculuklar aldı
- Bosslar sabit sıraya girdi, her biri kendi gezegenine ve dövüş kuralına kavuştu
- Kalıcı güçler ve yetenekler yenilendi, tuşlar ayarlanabilir oldu
- Nick, bayrak ve sıralama eklendi
- Akıcılık için kalite ayarı oyun sırasında kendini bilgisayara göre düzenliyor

## Yazı tipleri

Titan One, Rubik ve Nunito (SIL Open Font License).
