package models

// user adalah satu baris di tabel users.
type User struct {
	ID           int    `json:"id"`
	Name         string `json:"name" gorm:"size:100;not null"`
	Username     string `json:"username" gorm:"size:50;not null;unique"`
	Email        string `json:"-" gorm:"size:100;not null;unique"`
	PasswordHash string `json:"-" gorm:"size:255;not null"`
	Photo        string `json:"photo,omitempty" gorm:"type:text;not null;default:''"`
}
