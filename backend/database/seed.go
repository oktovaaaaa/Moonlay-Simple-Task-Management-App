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
		{Name: "Oktova", Username: "oktovaaaaa", Email: "oktova@email.com", PasswordHash: string(hash)},
		{Name: "Brahmana", Username: "brahmana", Email: "brahmana@email.com", PasswordHash: string(hash)},
		{Name: "Kenedi", Username: "kenedi", Email: "kenedi@email.com", PasswordHash: string(hash)},
	}
	if err := DB.Create(&users).Error; err != nil {
		return err
	}

	today := time.Now().Format("2006-01-02")
	nextWeek := time.Now().AddDate(0, 0, 7).Format("2006-01-02")
	tasks := []models.Task{
		{TaskInput: models.TaskInput{Title: "Desain halaman login", Status: "done", Deadline: today, AssigneeID: users[0].ID}},
		{TaskInput: models.TaskInput{Title: "Buat API task", Status: "in_progress", Deadline: today, AssigneeID: users[1].ID}},
		{TaskInput: models.TaskInput{Title: "Susun Postman Collection", Status: "in_review", Deadline: nextWeek, AssigneeID: users[2].ID}},
		{TaskInput: models.TaskInput{Title: "Tulis README", Status: "todo", Deadline: nextWeek, AssigneeID: users[2].ID}},
	}
	return DB.Create(&tasks).Error
}
