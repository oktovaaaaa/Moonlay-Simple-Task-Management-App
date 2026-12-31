package models

import (
	"time"

	"gorm.io/gorm"
)

type TaskInput struct {
	Title       string `json:"title" binding:"required,max=150" gorm:"size:150;not null"`
	Description string `json:"description" gorm:"type:text;not null;default:''"`
	Status      string `json:"status" binding:"required,oneof=todo in_progress in_review done" gorm:"size:20;not null;check:chk_tasks_status,status IN ('todo','in_progress','in_review','done')"`
	Deadline    string `json:"deadline" binding:"required,datetime=2006-01-02" gorm:"type:date;not null"`
	AssigneeID  *int   `json:"assignee_id"`
}

type StatusInput struct {
	Status string `json:"status" binding:"required,oneof=todo in_progress in_review done"`
}

type Task struct {
	ID int `json:"id"`
	TaskInput
	CreatedByID int       `json:"created_by_id" gorm:"not null"`
	CreatedAt   time.Time `json:"created_at" gorm:"not null;default:now()"`
	UpdatedAt   time.Time `json:"updated_at" gorm:"not null;default:now()"`
	Assignee    *User     `json:"assignee"`
	CreatedBy   User      `json:"created_by"`
}

func (t Task) CanChangeStatus(userID int) bool {
	return t.CreatedByID == userID || t.AssigneeID == nil || *t.AssigneeID == userID
}

func (t *Task) AfterFind(*gorm.DB) error {
	t.Deadline = t.Deadline[:10]
	return nil
}

type TaskFilter struct {
	Status       []string `json:"status"`
	Title        string   `json:"title"`
	Assignee     string   `json:"assignee"`
	CreatedBy    string   `json:"created_by"`
	DeadlineFrom string   `json:"deadline_from"`
	DeadlineTo   string   `json:"deadline_to"`
}
