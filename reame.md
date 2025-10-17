# MVC Frontend Example - Kullanıcı Yönetim Sistemi

Bu proje, **Model-View-Controller (MVC)** mimarisinin frontend teknolojileri ile nasıl uygulanabileceğini gösteren bir örnek uygulamadır. Proje, kullanıcı bilgilerini yönetmek için basit bir arayüz sunar.

![MVC Model](img/MVC_model.png)

## 🎯 Proje Amacı

Bu projenin temel amacı, MVC (Model-View-Controller) mimarisinin frontend geliştirmede nasıl kullanılabileceğini pratik bir örnekle göstermektir. Projede:

- **Model**: Veri yönetimi ve iş mantığı
- **View**: Kullanıcı arayüzü ve görselleştirme
- **Controller**: Model ve View arasındaki etkileşimi yönetme

konuları ele alınmıştır.

## 📁 Proje Yapısı

```text
mvc_example/
├── README.md
├── Controller/
│   └── App.js          # Ana kontroller dosyası
├── Model/
│   └── Model.js        # Veri modeli ve iş mantığı
├── View/
│   ├── index.html      # Ana HTML dosyası
│   ├── index.css       # Stil dosyası
│   └── View.js         # Görünüm kontrolü
└── img/
    └── MVC_model.png   # MVC mimarisi görseli
```

## 🔧 Özellikler

- ✅ Kullanıcı ekleme
- ✅ Kullanıcı listesini görüntüleme
- ✅ Responsive tasarım
- ✅ Modern JavaScript (ES6+ modules)
- ✅ MVC mimarisi ile temiz kod yapısı

## 🚀 Nasıl Çalıştırılır

1. **Projeyi klonlayın veya indirin**

   ```bash
   git clone <repository-url>
   cd mvc_example
   ```

2. **Local server başlatın**
   
   Python kullanarak:

   ```bash
   python -m http.server 8000
   ```
   
   Node.js kullanarak:

   ```bash
   npx serve .
   ```
   
   VS Code Live Server extension kullanarak:

   - VS Code'da projeyi açın
   - `index.html` dosyasına sağ tıklayın
   - "Open with Live Server" seçeneğini seçin

3. **Tarayıcıda açın**

   ```text
   http://localhost:8000/View/index.html
   ```

## 📋 MVC Bileşenleri

### Model (Model/Model.js)

- Kullanıcı verilerini tutar
- Yeni kullanıcı ekleme fonksiyonu
- Kullanıcıları getirme fonksiyonu
- Veri manipülasyon işlemleri

```javascript
// Örnek kullanım
model.addUser({ name, surname, age, city });
const users = model.getUsers();
```

### View (View/)

- **index.html**: Ana sayfa yapısı
- **View.js**: Tabloyu render etme fonksiyonu
- **index.css**: Stil ve görünüm
- Kullanıcı arayüzü bileşenleri

```javascript
// Tabloyu güncelleme
renderTable(users);
```

### Controller (Controller/App.js)

- Form işlemlerini yönetir
- Model ve View arasındaki iletişimi sağlar
- Event listener'ları tanımlar
- Kullanıcı etkileşimlerini kontrol eder

## 💡 Kullanım

1. **Mevcut Kullanıcıları Görüntüleme**: Sayfa yüklendiğinde mevcut kullanıcılar tabloda görüntülenir
2. **Yeni Kullanıcı Ekleme**:
   - Formu doldurun (İsim, Soyisim, Yaş, Şehir)
   - "Kaydet" butonuna tıklayın
   - Yeni kullanıcı tabloya otomatik olarak eklenir

## 🛠 Teknolojiler

- **HTML5**: Yapısal markup
- **CSS3**: Stil ve responsive tasarım
- **JavaScript ES6+**: Modern JavaScript özellikleri
- **Modules**: ES6 modül sistemi

## 📚 MVC Mimarisi Hakkında

**Model-View-Controller (MVC)**, yazılım geliştirmede yaygın olarak kullanılan bir mimari desendir:

- **Model**: Uygulamanın veri katmanı ve iş mantığı
- **View**: Kullanıcı arayüzü ve veri görselleştirme
- **Controller**: Model ve View arasındaki koordinasyonu sağlar

Bu mimari, kodun organize edilmesini, bakımını ve test edilmesini kolaylaştırır.

## 🎨 Ekran Görüntüleri

Uygulama, kullanıcı dostu bir arayüz sunar:

- Temiz ve modern tasarım
- Responsive layout
- Kolay kullanılabilir form
- Dinamik tablo güncelleme

## 🔄 Gelecek Geliştirmeler

- [ ] Kullanıcı silme özelliği
- [ ] Kullanıcı düzenleme özelliği
- [ ] Veri doğrulama
- [ ] Local Storage entegrasyonu
- [ ] Arama ve filtreleme

## 📝 Lisans

Bu proje eğitim amaçlı olarak geliştirilmiştir.

---

**Not**: Bu proje, MVC mimarisinin frontend uygulamalarında nasıl kullanılabileceğini öğretmek amacıyla hazırlanmıştır. Gerçek projelerde daha kapsamlı veri doğrulama ve hata yönetimi implementasyonları gereklidir.