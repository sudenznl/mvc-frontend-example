# MVC Frontend Example 

Bu proje, **Model-View-Controller (MVC)** mimarisinin frontend teknolojileri ile nasıl uygulanabileceğini gösteren bir örnek uygulamadır. Proje, kullanıcı bilgilerini yönetmek için basit bir arayüz sunar.

![MVC Model](img/MVC_model.png)

## Proje Amacı

Bu projenin temel amacı, MVC (Model-View-Controller) mimarisinin frontend geliştirmede nasıl kullanılabileceğini pratik bir örnekle göstermektir. 

Projede:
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

##  MVC Bileşenleri :

### Model (Model/Model.js)
- Kullanıcı verilerini tutar
- Yeni kullanıcı ekleme fonksiyonu
- Kullanıcıları getirme fonksiyonu
- Veri manipülasyon işlemleri

### View (View/)
- **index.html**: Ana sayfa yapısı
- **View.js**: Tabloyu render etme fonksiyonu
- **index.css**: Stil ve görünüm
- Kullanıcı arayüzü bileşenleri

### Controller (Controller/App.js)
- Form işlemlerini yönetir
- Model ve View arasındaki iletişimi sağlar
- Event listener'ları tanımlar
- Kullanıcı etkileşimlerini kontrol eder

##  MVC Mimarisi Hakkında

**Model-View-Controller (MVC)**, yazılım geliştirmede yaygın olarak kullanılan bir mimari desendir:

- **Model**: Uygulamanın veri katmanı ve iş mantığı
- **View**: Kullanıcı arayüzü ve veri görselleştirme
- **Controller**: Model ve View arasındaki koordinasyonu sağlar

Bu mimari, kodun organize edilmesini, bakımını ve test edilmesini kolaylaştırır.

**Not**: Bu proje, MVC mimarisinin frontend uygulamalarında nasıl kullanılabileceğini öğretmek amacıyla hazırlanmıştır. Gerçek projelerde daha kapsamlı veri doğrulama ve hata yönetimi implementasyonları gereklidir.