package models

import "gorm.io/gorm"

// TaskInput berisi data yang boleh diisi user.
type TaskInput struct {
	Title       string `json:"title" binding:"required,max=150" gorm:"size:150;not null"`
	Description string `json:"description" gorm:"type:text;not null;default:''"`
	Status      string `json:"status" binding:"required,oneof=todo in_progress in_review done" gorm:"size:20;not null;check:chk_tasks_status,status IN ('todo','in_progress','in_review','done')"`
	Deadline    string `json:"deadline" binding:"required,datetime=2006-01-02" gorm:"type:date;not null"`
	AssigneeID  int    `json:"assignee_id" binding:"required" gorm:"not null"`
}

// Task adalah satu baris di tabel tasks.
type Task struct {
	ID int `json:"id"`
	TaskInput
	Assignee User `json:"assignee" binding:"-"`
}

// PostgreSQL mengembalikan tanggal beserta jam, jadi diambil "2026-12-31" saja.
func (t *Task) AfterFind(*gorm.DB) error {
	t.Deadline = t.Deadline[:10]
	return nil
}

// taskFilter berisi pilihan pencarian, isian yang kosong diabaikan.
type TaskFilter struct {
	Status       []string `json:"status"`
	Title        string   `json:"title"`
	Assignee     string   `json:"assignee"`
	DeadlineFrom string   `json:"deadline_from"`
	DeadlineTo   string   `json:"deadline_to"`
}
