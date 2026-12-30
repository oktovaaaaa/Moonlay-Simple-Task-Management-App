package services

import (
	"errors"
	"os"
	"strconv"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"

	"tatatugas/database"
	"tatatugas/models"
)

var ErrWrongLogin = errors.New("username atau password salah")

// login mencocokkan username dan password, lalu membuat token.
func Login(username, password string) (string, models.User, error) {
	var user models.User
	if err := database.DB.First(&user, "username = ?", username).Error; err != nil {
		return "", user, ErrWrongLogin
	}
	if bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)) != nil {
		return "", user, ErrWrongLogin
	}
	token, err := CreateToken(user.ID)
	return token, user, err
}

// createToken membuat token berisi ID user yang berlaku 24 jam.
func CreateToken(userID int) (string, error) {
	claims := jwt.RegisteredClaims{
		Subject:   strconv.Itoa(userID),
		ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)),
	}
	return jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte(os.Getenv("JWT_SECRET")))
}

// checkToken memeriksa apakah token asli dan belum kedaluwarsa.
func CheckToken(token string) error {
	_, err := jwt.Parse(token, func(*jwt.Token) (any, error) {
		return []byte(os.Getenv("JWT_SECRET")), nil
	}, jwt.WithValidMethods([]string{"HS256"}), jwt.WithExpirationRequired())
	return err
}
