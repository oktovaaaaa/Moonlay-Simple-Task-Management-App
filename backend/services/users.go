package services

import (
	"tatatugas/database"
	"tatatugas/models"
)

// getUsers mengambil semua user untuk dropdown assignee.
func GetUsers() ([]models.User, error) {
	users := []models.User{}
	err := database.DB.Order("name").Find(&users).Error
	return users, err
}
