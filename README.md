# LinkedInsight - LinkedIn AI Comment Generator

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Extension-blue)](https://chrome.google.com/webstore)

LinkedInsight is a Chrome extension that analyzes LinkedIn posts and generates intelligent comments in your chosen style, language, and tone.

## ✨ Features

- **Multi-language Support**: Turkish and English interface
- **AI-Powered**: High-quality comment generation using OpenAI GPT models
- **Customizable Styles**: 9 different styles including Professional, Friendly, Thought Leader
- **Tone Control**: 10+ tone options like Positive, Neutral, Constructive
- **Rate Limiting**: Controls API costs with built-in limits
- **Secure**: Your API key is stored locally in your browser
- **Easy to Use**: One-click comment generation

## 🚀 Installation

### From Chrome Web Store (Coming Soon)
1. Visit [Chrome Web Store](https://chrome.google.com/webstore)
2. Search for "LinkedInsight"
3. Click "Add to Chrome"

### Manual Installation (Development)
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/linkedin-commenter.git
   cd linkedin-commenter
   ```

2. Open Chrome extensions page:
   - Type `chrome://extensions/` in address bar
   - Enable "Developer mode" in top right

3. Click "Load unpacked" button
4. Select this folder

## 📖 Usage

### Initial Setup
1. Click the extension icon
2. Click "Open Options"
3. Enter your OpenAI API key
4. Configure language and other preferences

### Comment Generation
1. Go to a LinkedIn post
2. Click "Generate Comment" button (appears below comment box)
3. AI comment is automatically inserted into the comment box

### Advanced Features
- **Long Press**: Hold mouse button to select style, tone, and stance
- **Language Detection**: Generates comments matching the post's language
- **Customization**: Max lines, emoji limits, and other settings

## ⚙️ Configuration

### Basic Settings
- **UI Language**: Turkish or English interface
- **OpenAI Model**: GPT-4o-mini, GPT-4o, GPT-4.1, etc.
- **API Key**: Get from OpenAI

### Defaults
- **Style**: Professional, Friendly, Thought Leader, etc.
- **Tone**: Positive, Neutral, Constructive, etc.
- **Stance**: None, Positive, Neutral, etc.
- **Extra Tone**: Custom context or industry information

### Limits
- **Max Lines**: Comment length limit
- **Max Emojis**: Emoji count limit

## 🔧 Development

### Requirements
- Node.js 16+
- Chrome Browser

### Development Environment
1. Install dependencies:
   ```bash
   npm install
   ```

2. Reload extension after code changes:
   - Reload extension in Chrome extensions page

### Code Structure
```
├── manifest.json      # Extension manifest
├── content.js         # LinkedIn page script
├── options.html       # Settings page
├── options.js         # Settings script
├── popup.html         # Extension popup
├── popup.js           # Popup script
└── README.md          # This file
```

### Contributing
1. Fork the project
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 🔒 Security

- Your API key is stored only in your browser
- Direct connection to OpenAI API from your browser
- Rate limiting controls API costs
- Content Security Policy prevents XSS attacks

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) - For AI technology
- [LinkedIn](https://linkedin.com/) - For the platform
- Open source community

## 📞 Contact

- **Developer**: Okan Serkan Erkan
- **LinkedIn**: [linkedin.com/in/s2erkan](https://linkedin.com/in/s2erkan)
- **Website**: [oserkan.dev](https://oserkan.dev)

---

⭐ If this project helped you, please give it a star!

---

---

---

# LinkedInsight - LinkedIn AI Yorum Üretici

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Eklentisi-blue)](https://chrome.google.com/webstore)

LinkedInsight, LinkedIn gönderilerini analiz eden ve seçtiğiniz tarzda, dilde ve tonlamada akıllı yorumlar üreten bir Chrome uzantısıdır.

## ✨ Özellikler

- **Çok Dilli Destek**: Türkçe ve İngilizce arayüz
- **AI Güçlendirmesi**: OpenAI GPT modelleri ile yüksek kaliteli yorum üretimi
- **Özelleştirilebilir Tarzlar**: Profesyonel, Dostça, Vizyoner vb. 9 farklı tarz
- **Ton Kontrolü**: Pozitif, Nötr, Yapıcı vb. 10+ ton seçeneği
- **Rate Limiting**: API maliyetlerini kontrol altında tutar
- **Güvenli**: API anahtarınız yerel olarak saklanır
- **Kolay Kullanım**: Tek tıkla yorum üretimi

## 🚀 Kurulum

### Chrome Web Store'dan (Yakında)
1. [Chrome Web Store](https://chrome.google.com/webstore) sayfasını açın
2. "LinkedInsight" aramasını yapın
3. "Ekle" butonuna tıklayın

### Manuel Kurulum (Geliştirme)
1. Bu repository'yi klonlayın:
   ```bash
   git clone https://github.com/yourusername/linkedin-commenter.git
   cd linkedin-commenter
   ```

2. Chrome'da uzantılar sayfasını açın:
   - Adres çubuğuna `chrome://extensions/` yazın
   - Sağ üstte "Geliştirici modu"nu etkinleştirin

3. "Paketlenmemiş uzantıyı yükle" butonuna tıklayın
4. Bu klasörü seçin

## 📖 Kullanım

### İlk Kurulum
1. Uzantı ikonuna tıklayın
2. "Ayarları Aç" butonuna tıklayın
3. OpenAI API anahtarınızı girin
4. Dil ve diğer tercihlerinizi ayarlayın

### Yorum Üretimi
1. LinkedIn'de bir gönderiye gidin
2. "Yorum Oluştur" butonuna tıklayın (yorum kutusunun altında belirir)
3. AI yorumu otomatik olarak yorum kutusuna eklenir

### Gelişmiş Özellikler
- **Uzun Basın**: Fareyi buton üzerinde basılı tutarak tarz, ton ve tutum seçin
- **Dil Algılama**: Gönderinin diline uygun yorum üretir
- **Özelleştirme**: Maksimum satır sayısı, emoji limiti vb. ayarlar

## ⚙️ Yapılandırma

### Temel Ayarlar
- **UI Dili**: Türkçe veya İngilizce arayüz
- **OpenAI Modeli**: GPT-4o-mini, GPT-4o, GPT-4.1 vb.
- **API Anahtarı**: OpenAI'dan alın

### Varsayılanlar
- **Tarza**: Profesyonel, Dostça, Vizyoner vb.
- **Ton**: Pozitif, Nötr, Yapıcı vb.
- **Tutum**: Yok, Olumlu, Dengeli vb.
- **Ek Ton**: Özel bağlam veya sektör bilgileri

### Sınırlamalar
- **Maks Satır**: Yorum uzunluğu limiti
- **Maks Emoji**: Emoji sayısı limiti

## 🔧 Geliştirme

### Gereksinimler
- Node.js 16+
- Chrome Browser

### Geliştirme Ortamı
1. Dependencies'leri yükleyin:
   ```bash
   npm install
   ```

2. Kod değişikliklerinden sonra uzantıyı yeniden yükleyin:
   - Chrome uzantılar sayfasında uzantıyı yeniden yükleyin

### Kod Yapısı
```
├── manifest.json      # Uzantı manifest'i
├── content.js         # LinkedIn sayfası script'i
├── options.html       # Ayarlar sayfası
├── options.js         # Ayarlar script'i
├── popup.html         # Uzantı popup'u
├── popup.js           # Popup script'i
└── README.md          # Bu dosya
```

### Katkıda Bulunma
1. Fork edin
2. Feature branch oluşturun: `git checkout -b feature/amazing-feature`
3. Değişikliklerinizi commit edin: `git commit -m 'Add amazing feature'`
4. Push yapın: `git push origin feature/amazing-feature`
5. Pull Request açın

## 🔒 Güvenlik

- API anahtarınız sadece tarayıcınızda saklanır
- OpenAI API'sine doğrudan tarayıcınızdan bağlanır
- Rate limiting ile API maliyetleri kontrol altında tutulur
- Content Security Policy ile XSS saldırıları önlenir

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır - detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 🙏 Teşekkürler

- [OpenAI](https://openai.com/) - AI teknolojisi için
- [LinkedIn](https://linkedin.com/) - Platform için
- Açık kaynak topluluğuna

## 📞 İletişim

- **Geliştirici**: Okan Serkan Erkan
- **LinkedIn**: [linkedin.com/in/s2erkan](https://linkedin.com/in/s2erkan)
- **Website**: [oserkan.dev](https://oserkan.dev)

---

⭐ Bu proje faydalı olduysa yıldız vermeyi unutmayın!