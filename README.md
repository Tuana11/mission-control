# Mission Control API

Ajanlara görev atamak ve görevleri takip etmek için geliştirilmiş bir REST API. Görevler oluşturulabilir, listelenebilir, güncellenebilir ve silinebilir. Görevler durumlarına ve önceliklerine göre filtrelenebilir, sayfalanabilir. Veriler bir JSON dosyasında kalıcı olarak saklanır.

Bu proje, Node.js ile Backend Programlama eğitimi kapsamında hazırlanmıştır. Arayüzü için: [Mission Control UI](https://github.com/Tuana11/mission-control-ui) · [Canlı demo](https://mission-control-ui.netlify.app)

## Kullanılan Teknolojiler

- **Node.js**: Sunucu ortamı
- **Express.js**: Web çatısı ve routing
- **fs modülü**: Verilerin `tasks.json` dosyasında saklanması
- **Postman**: API testleri

## Özellikler

- Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme (CRUD)
- **Logger middleware:** Her isteğin zamanı, metodu ve adresi terminale yazılır
- **Validation middleware:** Eksik ya da hatalı veriler `400` hatasıyla reddedilir
- **Filtreleme:** `status` ve `priority` alanlarına göre
- **Sayfalama:** `page` ve `limit` parametreleriyle
- Uygun HTTP durum kodları (`200`, `201`, `400`, `404`)

## Gereksinimler

- [Node.js](https://nodejs.org/) (v26.13.0 ile test edilmiştir)
- [Git](https://git-scm.com/)

### Windows

1. [nodejs.org](https://nodejs.org/) adresinden **LTS** sürümünün Windows yükleyicisini (`.msi`) indirip kurun.
2. [git-scm.com](https://git-scm.com/) adresinden Git'in Windows yükleyicisini indirip kurun.
3. Komutları **PowerShell** ya da **Komut İstemi** üzerinden çalıştırın.

### macOS

1. [nodejs.org](https://nodejs.org/) adresinden **LTS** sürümünün macOS yükleyicisini (`.pkg`) indirip kurun.
2. Git macOS'ta çoğunlukla hazır gelir. Kurulu değilse Terminal'de `git` yazdığınızda kurulum önerilir.
3. Komutları **Terminal** üzerinden çalıştırın.

### Linux

Ubuntu/Debian için:

```bash
sudo apt update
sudo apt install nodejs npm git
```

Paket yöneticisindeki Node.js sürümü eski olabilir. Güncel sürüm ve diğer dağıtımlar için [nodejs.org](https://nodejs.org/) adresine bakın.

### Kurulumu doğrulama

Tüm işletim sistemlerinde:

```bash
node -v
npm -v
git --version
```

## Kurulum ve Çalıştırma

Bu adımlar tüm işletim sistemlerinde aynıdır.

```bash
git clone https://github.com/Tuana11/mission-control.git
cd mission-control
npm install
node app.js
```

Sunucu `http://localhost:3000` adresinde çalışır. Durdurmak için `Ctrl + C`.

## API Uçları

| Method | Yol | Açıklama | Başarılı Kod | Hata Kodu |
|---|---|---|---|---|
| POST | `/tasks` | Yeni görev ekler | 201 | 400 |
| GET | `/tasks` | Tüm görevleri listeler | 200 | Yok |
| GET | `/tasks/:id` | Belirli bir görevin detayını getirir | 200 | 404 |
| PUT | `/tasks/:id` | Belirli bir görevi günceller | 200 | 400, 404 |
| DELETE | `/tasks/:id` | Belirli bir görevi siler | 200 | 404 |

Hatalı isteklerde `{ "error": "..." }` biçiminde bir cevap döner.

### Filtreleme ve Sayfalama

`GET /tasks` isteğe bağlı olarak şu parametreleri destekler:

| Parametre | Örnek | Açıklama |
|---|---|---|
| `status` | `/tasks?status=pending` | Duruma göre filtreler |
| `priority` | `/tasks?priority=high` | Önceliğe göre filtreler |
| `page`, `limit` | `/tasks?page=1&limit=2` | Sonuçları sayfalar |

Parametreler birlikte kullanılabilir: `/tasks?status=pending&priority=high&page=1&limit=2`

## Veri Modeli

| Alan | Tür | Olası Değerler | Açıklama |
|---|---|---|---|
| `id` | number | sistem verir | Görevin benzersiz numarası |
| `title` | string | serbest metin | Görev başlığı |
| `description` | string | serbest metin | Görev açıklaması |
| `priority` | string | `high`, `medium`, `low` | Görevin önem derecesi |
| `assignee` | string | serbest metin | Görevin atandığı ajan |
| `status` | string | `pending`, `in-progress`, `completed` | Görevin güncel durumu |
| `createdAt` | string | sistem verir | Oluşturulma zamanı (ISO formatında) |

## Örnek İstek

`POST /tasks`

```json
{
  "title": "Track suspicious vehicle",
  "description": "Monitor the gray car at the north junction for three days",
  "priority": "medium",
  "assignee": "Agent Eagle",
  "status": "pending"
}
```

Cevap (`201 Created`):

```json
{
  "id": 4,
  "title": "Track suspicious vehicle",
  "description": "Monitor the gray car at the north junction for three days",
  "priority": "medium",
  "assignee": "Agent Eagle",
  "status": "pending",
  "createdAt": "2026-12-13T10:00:00.000Z"
}
```


## Proje Yapısı

```
mission-control/
├── docs/
│   └── Project_intro.pdf   # Proje tanıtım dokümanı
├── screenshots/            # Postman test ekran görüntüleri
├── .gitignore              # GitHub'a yüklenmeyecek dosyalar (node_modules)
├── app.js                  # Sunucu, middleware'ler ve route'lar
├── package.json            # Proje bilgileri ve bağımlılıklar
├── package-lock.json       # Bağımlılıkların kesin sürümleri
├── README.md
└── tasks.json              # Görev verileri
```

## Postman Testleri

### Görev Ekleme (POST /tasks)

Başarılı istek (`201 Created`):

![POST /tasks](screenshots/01-post-task.png)

Hatalı istekler (`400 Bad Request`):

![POST /tasks hata 1](screenshots/01-post-error-task.png)
![POST /tasks hata 2](screenshots/01-post-error-task-2.png)
![POST /tasks hata 3](screenshots/01-post-error-task-3.png)

### Görevleri Listeleme (GET /tasks)

![GET /tasks](screenshots/02-get-tasks.png)

Bulunamayan görev (`404 Not Found`):

![GET /tasks/:id hata](screenshots/02-get-task-error.png)

### Görev Güncelleme (PUT /tasks/:id)

Başarılı istek (`200 OK`):

![PUT /tasks/:id](screenshots/03-put-task.png)

Hatalı istek:

![PUT /tasks/:id hata](screenshots/03-put-task-error.png)

### Görev Silme (DELETE /tasks/:id)

Başarılı istek (`200 OK`):

![DELETE /tasks/:id](screenshots/04-delete-task.png)

Bulunamayan görev (`404 Not Found`):

![DELETE /tasks/:id hata](screenshots/04-delete-task-error.png)

### Filtreleme ve Sayfalama

![Filtreleme 1](screenshots/05-filter-task.png)
![Filtreleme 2](screenshots/05-filter-task-2.png)
![Filtreleme 3](screenshots/05-filter-task-3.png)
![Filtreleme 4](screenshots/05-filter-task-4.png)
![Filtreleme 5](screenshots/05-filter-task-5.png)
![Filtreleme 6](screenshots/05-filter-task-6.png)

## Dokümantasyon

Proje tanıtım dokümanı: [docs/Project_intro.pdf](docs/Project_intro.pdf)

