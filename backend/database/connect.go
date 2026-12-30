package database

import (
	"os"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"

	"tatatugas/models"
)

// db yg dipakai semua service untuk mengakses database.
var DB *gorm.DB

// menyambungkan database, lalu membuat tabel yang belum ada.
func Connect() error {
	db, err := gorm.Open(postgres.Open(os.Getenv("DATABASE_URL")), &gorm.Config{TranslateError: true})
	if err != nil {
		return err
	}
	DB = db
	return DB.AutoMigrate(&models.User{}, &models.Task{})
}
