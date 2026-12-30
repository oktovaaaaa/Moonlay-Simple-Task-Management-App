package services

import (
	"tatatugas/database"
	"tatatugas/models"
)

// mengambil semua task beserta assigne, deadline terdekat di paling atas

func GetTasks() ([]models.Task, error) {
	tasks := []models.Task{}
	err := database.DB.Preload("Assignee").Order("deadline,id").Find(&tasks).Error
	return tasks, err
}

func GetTask(id int) (models.Task, error) {
	var task models.Task
	err := database.DB.Preload("Assignee").First(&task, id).Error
	return task, err
}

func CreateTask(input models.TaskInput) (models.Task, error) {
	task := models.Task{TaskInput: input}
	if err := database.DB.Create(&task).Error; err != nil {
		return task, err
	}
	return GetTask(task.ID)
}

func UpdateTask(task models.Task) (models.Task, error) {
	if err := database.DB.Omit("Assignee").Save(&task).Error; err != nil {
		return task, err
	}
	return GetTask(task.ID)
}

func DeleteTask(id int) error {
	return database.DB.Delete(&models.Task{}, id).Error
}
