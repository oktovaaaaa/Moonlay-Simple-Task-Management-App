package services

import (
	"tatatugas/database"
	"tatatugas/models"
)

func GetTasks() ([]models.Task, error) {
	tasks := []models.Task{}
	err := database.DB.Preload("Assignee").Preload("CreatedBy").Order("deadline,id").Find(&tasks).Error
	return tasks, err
}

func FindTasks(filter models.TaskFilter) ([]models.Task, error) {
	query := database.DB.Joins("Assignee").Joins("CreatedBy").Order("deadline, tasks.id")
	if len(filter.Status) > 0 {
		query = query.Where("status IN ?", filter.Status)
	}
	if filter.Title != "" {
		query = query.Where("title ILIKE ?", "%"+filter.Title+"%")
	}
	if filter.Assignee != "" {
		query = query.Where(`"Assignee".name ILIKE ? OR assignee_id IS NULL`, "%"+filter.Assignee+"%")
	}
	if filter.CreatedBy != "" {
		query = query.Where(`"CreatedBy".name ILIKE ?`, "%"+filter.CreatedBy+"%")
	}
	if filter.DeadlineFrom != "" {
		query = query.Where("deadline >= ?", filter.DeadlineFrom)
	}
	if filter.DeadlineTo != "" {
		query = query.Where("deadline <= ?", filter.DeadlineTo)
	}
	tasks := []models.Task{}
	err := query.Find(&tasks).Error
	return tasks, err
}

func GetTask(id int) (models.Task, error) {
	var task models.Task
	err := database.DB.Preload("Assignee").Preload("CreatedBy").First(&task, id).Error
	return task, err
}

func CreateTask(input models.TaskInput, userID int) (models.Task, error) {
	task := models.Task{TaskInput: input, CreatedByID: userID}
	if err := database.DB.Create(&task).Error; err != nil {
		return task, err
	}
	return GetTask(task.ID)
}

func UpdateTask(task models.Task) (models.Task, error) {
	if err := database.DB.Omit("Assignee", "CreatedBy").Save(&task).Error; err != nil {
		return task, err
	}
	return GetTask(task.ID)
}

func DeleteTask(id int) error {
	return database.DB.Delete(&models.Task{}, id).Error
}
