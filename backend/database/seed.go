package database

import (
	"time"

	"golang.org/x/crypto/bcrypt"

	"tatatugas/models"
)

// akun untuk demo
func AddDemoData() error {
	var count int64
	if err := DB.Model(&models.User{}).Count(&count).Error; err != nil || count > 0 {
		return err
	}

	hash, err := bcrypt.GenerateFromPassword([]byte("Oktovalolos123!"), bcrypt.DefaultCost)
	if err != nil {
		return err
	}
	users := []models.User{
		{Name: "Oktova", Email: "oktova@email.com", PasswordHash: string(hash)},
		{Name: "Brahmana", Email: "brahmana@email.com", PasswordHash: string(hash)},
		{Name: "Kenedi", Email: "kenedi@email.com", PasswordHash: string(hash)},
	}
	if err := DB.Create(&users).Error; err != nil {
		return err
	}

	oktova, brahmana, kenedi := users[0].ID, users[1].ID, users[2].ID
	// day(1) berarti besok, day(-1) berarti kemarin
	day := func(n int) string { return time.Now().AddDate(0, 0, n).Format("2006-01-02") }

	inputs := []models.TaskInput{
		{Title: "Desain halaman login", Description: "Form email, password, dan captcha dengan pesan error yang jelas.", Status: "done", Deadline: day(-2), AssigneeID: oktova},
		{Title: "Buat API task", Description: "Endpoint untuk tambah, lihat, ubah, dan hapus data.", Status: "in_progress", Deadline: day(-1), AssigneeID: brahmana},
		{Title: "Susun Postman Collection", Description: "Semua endpoint lengkap dengan contoh response.", Status: "in_review", Deadline: day(0), AssigneeID: kenedi},
		{Title: "Hubungkan chatbot ke Gemini", Description: "Jawab pertanyaan seputar task dari data di database.", Status: "in_progress", Deadline: day(3), AssigneeID: oktova},
		{Title: "Tulis README", Description: "Cara instalasi, akun demo, dan cara kerja chatbot.", Status: "todo", Deadline: day(7), AssigneeID: kenedi},
	}
	tasks := make([]models.Task, len(inputs))
	for i, input := range inputs {
		tasks[i].TaskInput = input
	}
	return DB.Create(&tasks).Error
}
