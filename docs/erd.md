# ERD TataTugas

Database memakai PostgreSQL dan berisi dua tabel, `users` dan `tasks`. Diagram dibuat dengan [dbdiagram.io](https://dbdiagram.io).

![ERD TataTugas](erd.png)

## Tabel users

Menyimpan user yang bisa login.

| Kolom | Tipe | Aturan | Keterangan |
|---|---|---|---|
| `id` | bigint | Primary key, otomatis | ID user |
| `name` | varchar(100) | Wajib | Nama user |
| `email` | varchar(100) | Wajib, unik | Email untuk login |
| `password_hash` | varchar(255) | Wajib | Password dalam bentuk hash bcrypt |

## Tabel tasks

Menyimpan semua task.

| Kolom | Tipe | Aturan | Keterangan |
|---|---|---|---|
| `id` | bigint | Primary key, otomatis | ID task |
| `title` | varchar(150) | Wajib | Judul |
| `description` | text | Wajib, bawaannya teks kosong | Deskripsi |
| `status` | varchar(20) | Wajib, dibatasi `chk_tasks_status` | `todo`, `in_progress`, `in_review`, atau `done` |
| `deadline` | date | Wajib | Tanggal deadline |
| `assignee_id` | bigint | Foreign key ke `users.id`, boleh kosong | User yang mengerjakan. Kosong berarti semua user |
| `created_by_id` | bigint | Foreign key ke `users.id`, wajib | User yang membuat task |
| `created_at` | timestamptz | Wajib, otomatis | Waktu task dibuat |
| `updated_at` | timestamptz | Wajib, otomatis | Waktu task terakhir diubah |

## Relasi

| Nama | Dari | Ke | Jenis |
|---|---|---|---|
| `fk_tasks_assignee` | `tasks.assignee_id` | `users.id` | Many to one, boleh kosong |
| `fk_tasks_created_by` | `tasks.created_by_id` | `users.id` | Many to one, wajib |

Artinya, satu user bisa membuat dan mengerjakan banyak task. Setiap task punya satu pembuat dan paling banyak satu assignee.
