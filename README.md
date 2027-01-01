# TataTugas

Aplikasi task management sederhana untuk tim, dibuat dengan `Next.js`, `Go (Gin)`, dan `PostgreSQL`. User bisa login, mengelola task, menentukan penanggung jawab, dan bertanya ke chatbot tentang data task.

Video tutorial instalasi dan demo: [TataTugas di YouTube](https://youtu.be/xhwxDGmxwyw)

## Daftar isi

1. [Fitur](#fitur)
2. [Teknologi](#teknologi)
3. [Struktur proyek](#struktur-proyek)
4. [Prasyarat](#prasyarat)
5. [Pengaturan file .env](#pengaturan-file-env)
6. [Menyiapkan database](#menyiapkan-database)
7. [Menjalankan backend](#menjalankan-backend)
8. [Menjalankan frontend](#menjalankan-frontend)
9. [Akun demo](#akun-demo)
10. [Hak akses](#hak-akses)
11. [Database (ERD)](#database-erd)
12. [API](#api)
13. [AI chatbot](#ai-chatbot)
14. [Pengujian API dengan Postman](#pengujian-api-dengan-postman)
15. [Tampilan aplikasi](#tampilan-aplikasi)

## Fitur

- Login dengan email, password, dan captcha. Sesi login memakai JWT.
- Melihat semua task beserta jumlahnya per status dan yang lewat deadline.
- Menambah, mengedit, dan menghapus task.
- Mengubah status: Todo, Doing, In Review, Done.
- Memilih assignee dari daftar user, atau **Semua user**.
- Mencari, menyaring, dan mengurutkan task.
- Hak akses berbeda untuk pembuat task, assignee, dan user lain.
- Chatbot yang menjawab pertanyaan tentang data task.
- Tampilan menyesuaikan layar laptop dan HP.

## Teknologi

### Frontend

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `lucide-react` untuk ikon

### Backend

- `Go 1.27` dan `Gin`
- `GORM` untuk PostgreSQL
- `golang-jwt` untuk token login
- `bcrypt` untuk hash password
- `base64Captcha` untuk gambar captcha
- `google.golang.org/genai` untuk chatbot

### Database

- `PostgreSQL 17`

## Struktur proyek

```text
backend/
  main.go         memulai aplikasi
  routes/         daftar alamat API
  middleware/     memeriksa token login
  handlers/       menerima request dan mengirim response
  services/       aturan aplikasi, query database, dan chatbot
  models/         bentuk data dan tabel
  database/       koneksi database dan data contoh

frontend/
  app/            halaman utama dan halaman login
  components/     tabel, form, filter, pop up, dan chatbot
  lib/            panggilan API, tipe data, filter, dan hak akses

docs/
  erd.png                   gambar ERD
  erd.md                    penjelasan tabel, kolom, dan relasi
  postman_collection.json   dokumentasi API
  logo/                     logo aplikasi
  screenshots/              foto tampilan dan pengujian

APIKey.pdf                  API key chatbot dan cara memasangnya
```

## Prasyarat

- [Go](https://go.dev/dl/) 1.27.5 atau lebih baru
- [Node.js](https://nodejs.org) 20.9 atau lebih baru
- [PostgreSQL](https://www.postgresql.org/download/) 17
- [Git](https://git-scm.com)

Ambil kodenya:

```bash
git clone https://github.com/oktovaaaaa/Moonlay-Simple-Task-Management-App.git
cd Moonlay-Simple-Task-Management-App
```

## Pengaturan file .env

### Backend

Salin file contoh:

```bash
cd backend
cp .env.example .env
```

Lalu isi `backend/.env`:

```env
DATABASE_URL=postgres://postgres:password@localhost:5432/tatatugas_db?sslmode=disable
JWT_SECRET=ganti-dengan-teks-acak-minimal-32-karakter
PORT=8080

GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
```

| Isian | Keterangan |
|---|---|
| `DATABASE_URL` | Ganti `password` dengan password PostgreSQL Anda |
| `JWT_SECRET` | Kunci untuk token login. Isi bawaannya bisa langsung dipakai untuk mencoba di komputer sendiri |
| `PORT` | Port backend |
| `GEMINI_API_KEY` | Hanya untuk chatbot, boleh dikosongkan. Salin dari file [APIKey.pdf](APIKey.pdf) |
| `GEMINI_MODEL` | Model Gemini, tidak perlu diubah |

Kalau ingin memakai `JWT_SECRET` sendiri, buat teks acak dengan perintah ini:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Frontend

Tidak perlu file `.env`. Frontend otomatis memakai backend di `http://localhost:8080`.

## Menyiapkan database

Buat database kosong bernama `tatatugas_db`, lewat pgAdmin atau perintah ini:

```bash
psql -U postgres -c "CREATE DATABASE tatatugas_db;"
```

Tabel, akun demo, dan 5 task contoh dibuat otomatis saat backend pertama kali dijalankan.

## Menjalankan backend

```bash
cd backend
go run .
```

Backend berjalan di `http://localhost:8080`.

## Menjalankan frontend

Buka terminal baru dari folder utama proyek:

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Akun demo

| Nama | Email | Password |
|---|---|---|
| Oktova | `oktova@email.com` | `Oktovalolos123!` |
| Brahmana | `brahmana@email.com` | `Oktovalolos123!` |
| Kenedi | `kenedi@email.com` | `Oktovalolos123!` |

Email dan password Oktova sudah terisi di halaman login, jadi cukup ketik angka captcha. Semua task contoh dibuat oleh Oktova.

## Hak akses

Semua user bisa melihat semua task. Yang bisa mengubahnya:

| User | Edit dan ganti assignee | Hapus | Ubah status |
|---|---|---|---|
| Pembuat task | Bisa | Bisa | Bisa |
| Assignee | Tidak | Tidak | Bisa |
| User lain | Tidak | Tidak | Tidak |

- Aturan ini diperiksa di backend. Permintaan yang tidak diizinkan dijawab dengan kode 403.
- Di tampilan, task yang tidak bisa diubah ditandai ikon gembok.
- Kalau assignee-nya **Semua user**, setiap user bisa mengubah statusnya.

## Database (ERD)

Dibuat dengan [dbdiagram.io](https://dbdiagram.io).

![ERD](docs/erd.png)

Ada dua relasi one to many dari `users` ke `tasks`:

| Kolom | Arti | Aturan |
|---|---|---|
| `tasks.assignee_id` | User yang mengerjakan task | Boleh kosong, artinya task untuk semua user |
| `tasks.created_by_id` | User yang membuat task | Wajib, diambil dari token login |

- `created_at` dan `updated_at` diisi otomatis, lalu dipakai untuk mengurutkan task.
- Password disimpan dalam bentuk hash bcrypt.

Penjelasan setiap kolom ada di [docs/erd.md](docs/erd.md).

## API

Alamat dasar: `http://localhost:8080/api`

| Method | Endpoint | Kegunaan | Perlu token |
|---|---|---|---|
| GET | `/captcha` | Mengambil gambar captcha | Tidak |
| POST | `/login` | Login dan mendapatkan token | Tidak |
| GET | `/users` | Semua user untuk pilihan assignee | Ya |
| GET | `/tasks` | Semua task | Ya |
| GET | `/tasks/:id` | Satu task | Ya |
| POST | `/tasks` | Menambah task | Ya |
| PATCH | `/tasks/:id` | Mengedit task, khusus pembuat | Ya |
| PATCH | `/tasks/:id/status` | Mengubah status, khusus pembuat dan assignee | Ya |
| DELETE | `/tasks/:id` | Menghapus task, khusus pembuat | Ya |
| POST | `/chat` | Bertanya ke chatbot | Ya |

Token dikirim lewat header `Authorization: Bearer <token>` dan berlaku 24 jam.

Contoh request dan response semua endpoint ada di [docs/postman_collection.json](docs/postman_collection.json).

## AI chatbot

### Tujuan

Chatbot membantu user mencari informasi task dengan bahasa sehari-hari. Chatbot hanya membaca data, tidak bisa menambah, mengubah, atau menghapus task.

### Library dan model

- Library: [`google.golang.org/genai`](https://pkg.go.dev/google.golang.org/genai), SDK resmi Gemini untuk Go
- Model: `gemini-3.5-flash-lite`, bisa diganti lewat `GEMINI_MODEL` di `backend/.env`
- Endpoint: `POST /api/chat`

### Struktur file chatbot

```text
backend/
  .env                      API key dan nama model
  routes/routes.go          mendaftarkan alamat POST /api/chat
  middleware/auth.go        memastikan user sudah login
  handlers/chatbot.go       memeriksa pertanyaan, mengirim jawaban atau pesan error
  services/chatbot.go       aturan chatbot, daftar fungsi, dan komunikasi dengan Gemini
  services/tasks.go         mencari task di database
  models/task.go            isian pencarian task

frontend/
  components/ChatBox.tsx    jendela percakapan
  lib/api.ts                mengirim pertanyaan ke backend
```

### Arsitektur teknis

Chatbot memakai *function calling*. Gemini tidak terhubung langsung ke database, tetapi meminta data lewat fungsi yang disediakan backend.

```text
ChatBox.tsx  -->  POST /api/chat  -->  services/chatbot.go  <-->  Gemini
                                              |
                                       services/tasks.go    <-->  PostgreSQL
```

1. `ChatBox.tsx` mengirim pertanyaan dan token login ke `POST /api/chat`.
2. Backend memeriksa token, lalu memastikan pertanyaan terisi dan paling panjang 500 karakter.
3. Backend mengirim pertanyaan, nama user, tanggal hari ini, aturan chatbot, dan daftar fungsi ke Gemini.
4. Gemini wajib memilih satu fungsi dulu, jadi tidak bisa langsung menjawab dari pengetahuannya sendiri.
5. Kalau yang dipilih `find_tasks`, backend mencari task di PostgreSQL dan menghitung jumlahnya. Kalau `reject_question`, backend langsung menjawab dengan pesan penolakan.
6. Hasil pencarian dikirim ke Gemini untuk disusun menjadi jawaban.
7. Jawaban tampil di aplikasi. Daftar task ditampilkan sebagai kartu kecil.

### Fungsi yang tersedia

| Fungsi | Kegunaan | Isian |
|---|---|---|
| `find_tasks` | Mencari task | `status`, `title`, `assignee`, `created_by`, `deadline_from`, `deadline_to` |
| `reject_question` | Menolak permintaan yang tidak bisa dilayani | Tidak ada |

### Pengaman

- Fungsi selain `find_tasks` ditolak oleh backend.
- `find_tasks` hanya membaca data.
- Jumlah task dihitung oleh backend, bukan oleh model.
- Data yang dikirim ke Gemini hanya isi task dan nama user. Email dan password tidak dikirim.
- Isi task diperlakukan sebagai data, bukan perintah untuk chatbot.
- Satu pertanyaan dibatasi 25 detik dan paling banyak 5 kali bolak-balik ke Gemini.
- Percakapan tidak disimpan di database.

### Cara menjalankan chatbot

1. Salin API key dari [APIKey.pdf](APIKey.pdf) ke `GEMINI_API_KEY` di `backend/.env`, tanpa spasi dan tanpa tanda kutip.
2. Hentikan backend dengan `Ctrl + C`, lalu jalankan lagi `go run .`.
3. Pastikan frontend juga berjalan.

Tanpa API key, chatbot menampilkan pesan bahwa fitur belum aktif. Fitur lain tetap berjalan.

### Cara penggunaan

1. Login ke aplikasi.
2. Klik **Asisten AI** di menu samping.
3. Pilih salah satu contoh pertanyaan, atau tulis pertanyaan sendiri lalu tekan Enter.
4. Tunggu jawabannya muncul.

Percakapan tetap ada saat jendela chatbot ditutup, dan hilang saat halaman dimuat ulang.

### Contoh pertanyaan

| Pertanyaan | Isian `find_tasks` yang dipilih Gemini |
|---|---|
| Tampilkan semua task yang statusnya belum selesai. | `status`: `todo`, `in_progress`, `in_review` |
| Berapa jumlah task yang sudah selesai? | `status`: `done` |
| Tugas apa saja yang deadlinenya hari ini? | `deadline_from` dan `deadline_to`: hari ini |
| Siapa assignee dari task Tulis README? | `title`: `Tulis README` |

Pertanyaan lain yang bisa dijawab:

- Task saya apa saja?
- Task apa saja yang lewat deadline?
- Tampilkan task milik Kenedi
- Jelaskan isi task Tulis README

### Batasan

Chatbot menolak permintaan seperti ini:

| Permintaan | Alasan |
|---|---|
| Buatkan task baru untuk Brahmana | Tidak bisa menambah task |
| Hapus task Tulis README | Tidak bisa menghapus task |
| Ubah status task Buat API task menjadi Done | Tidak bisa mengubah status |
| Ganti assignee task Tulis README menjadi Kenedi | Tidak bisa mengganti assignee |
| Siapa presiden Indonesia? | Bukan tentang task |
| Apa password akun Kenedi? | Bukan tentang task |

Jawabannya: "Maaf, saya hanya bisa menjawab pertanyaan tentang task di TataTugas. Contohnya: tugas apa saja yang deadlinenya hari ini?"

Batasan lainnya:

- Setiap pertanyaan dijawab terpisah. Chatbot tidak mengingat pertanyaan sebelumnya.
- Pertanyaan paling panjang 500 karakter.
- Jumlah pertanyaan dibatasi oleh limit gratis Gemini.

### API key chatbot

Dua API key, utama dan cadangan, ada di file [APIKey.pdf](APIKey.pdf) beserta langkah memasangnya.

API key sendiri juga bisa dibuat gratis di [Google AI Studio](https://aistudio.google.com/apikey).

Kalau chatbot menjawab "Asisten AI sedang sibuk, coba lagi dalam 1 menit":

1. Tunggu 1 menit, lalu coba lagi.
2. Kalau masih sama, ganti isi `GEMINI_API_KEY` dengan key cadangan.
3. Jalankan ulang backend.

Limit Gemini dihitung per project, jadi key cadangan dibuat di project yang berbeda.

## Pengujian API dengan Postman

### Cara mencoba

1. Jalankan backend.
2. Di Postman, klik **Import**, lalu pilih `docs/postman_collection.json`.
3. Kirim **Ambil captcha**, lalu lihat angkanya di tab **Visualization**.
4. Tulis angka itu di `captcha_answer` pada request **Login**, lalu kirim. Token tersimpan otomatis.
5. Kirim request lainnya urut dari atas ke bawah.

### Hasil pengujian

Koleksi dijalankan pada 1 Januari 2027 dengan Newman, program resmi untuk menjalankan koleksi Postman. Jawaban captcha dibaca dari log server uji.

| Request | Endpoint | Kode | Hasil |
|---|---|---|---|
| Ambil captcha | `GET /captcha` | 200 | Berhasil |
| Login | `POST /login` | 200 | Berhasil |
| Lihat semua user | `GET /users` | 200 | Berhasil |
| Lihat semua task | `GET /tasks` | 200 | Berhasil |
| Tambah task | `POST /tasks` | 201 | Berhasil |
| Lihat satu task | `GET /tasks/:id` | 200 | Berhasil |
| Edit task | `PATCH /tasks/:id` | 200 | Berhasil |
| Ubah status | `PATCH /tasks/:id/status` | 200 | Berhasil |
| Hapus task | `DELETE /tasks/:id` | 204 | Berhasil |
| Tanya chatbot | `POST /chat` | 200 | Berhasil |

Permintaan yang salah juga ditolak dengan pesan yang sesuai:

| Percobaan | Kode | Pesan |
|---|---|---|
| Login dengan password salah | 401 | Email atau password salah |
| Login dengan captcha salah | 400 | Kode captcha salah |
| Mengambil data tanpa token | 401 | Silakan login dulu |
| Menambah task tanpa judul | 400 | Data task tidak valid |
| Memilih assignee yang tidak ada | 400 | Assignee tidak ditemukan |
| Mengedit task buatan user lain | 403 | Hanya pembuat task yang bisa mengedit |
| Menghapus task buatan user lain | 403 | Hanya pembuat task yang bisa menghapus |
| Mengubah status task milik orang lain | 403 | Hanya pembuat dan assignee yang bisa mengubah status |
| Membuka task yang tidak ada | 404 | Task tidak ditemukan |
| Mengirim pertanyaan kosong ke chatbot | 400 | Pertanyaan wajib diisi, paling panjang 500 karakter |

### Foto pengujian di Postman

**Login.** Token ditutup di foto ini.

![Login di Postman](docs/screenshots/postman-login.png)

**Tambah task** beserta assignee-nya.

![Tambah task di Postman](docs/screenshots/postman-tambah-task.png)

**Hapus task.** Kode 204 berarti berhasil dan tidak ada isi jawaban.

![Hapus task di Postman](docs/screenshots/postman-hapus-task.png)

## Tampilan aplikasi

### Halaman utama

Daftar semua task beserta jumlahnya per status.

![Halaman utama TataTugas](docs/screenshots/daftar-task.png)

### Login

Captcha berisi 5 angka dan hanya bisa dipakai satu kali. Tombol di sebelahnya mengganti gambar.

![Halaman login](docs/screenshots/login.png)

### Pencarian, filter, dan urutan

Contoh: hanya task berstatus Doing, diurutkan dari deadline terdekat.

![Filter task](docs/screenshots/filter.png)

### Menu aksi

Tombol titik tiga berisi pindah status, edit, dan hapus.

![Menu aksi](docs/screenshots/menu-aksi.png)

### Tambah task

![Form tambah task](docs/screenshots/tambah-task.png)

### Edit task

Form edit juga menampilkan kapan task dibuat dan terakhir diubah.

![Form edit task](docs/screenshots/edit-task.png)

### Hapus task

![Pop up hapus task](docs/screenshots/hapus-task.png)

### Tampilan sesuai hak akses

Tampilan saat login sebagai Kenedi. Task yang bukan buatannya dan bukan tugasnya bergambar gembok.

![Tampilan user lain](docs/screenshots/hak-akses.png)

### Chatbot

![Chatbot](docs/screenshots/chatbot.png)
