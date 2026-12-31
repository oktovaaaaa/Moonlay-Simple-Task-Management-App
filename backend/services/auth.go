package services

import (
	"errors"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"

	"tatatugas/database"
	"tatatugas/models"
)

var ErrWrongLogin = errors.New("email atau password salah")

// login mencocokkan email dan password, lalu membuat token
func Login(email, password string) (string, models.User, error) {
	var user models.User
	// huruf besar dan spasi di ujung email diabaikan
	email = strings.ToLower(strings.TrimSpace(email))
	if err := database.DB.First(&user, "email = ?", email).Error; err != nil {
		return "", user, ErrWrongLogin
	}
	if bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)) != nil {
		return "", user, ErrWrongLogin
	}
	token, err := CreateToken(user.ID)
	return token, user, err
}

// createToken membuat token berisi ID user yang berlaku 24 jam
func CreateToken(userID int) (string, error) {
	claims := jwt.RegisteredClaims{
		Subject:   strconv.Itoa(userID),
		ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)),
	}
	return jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte(os.Getenv("JWT_SECRET")))
}

// checkToken memeriksa apakah token asli dan belum kedaluwarsa, lalu mengembalikan ID user
func CheckToken(token string) (int, error) {
	var claims jwt.RegisteredClaims
	_, err := jwt.ParseWithClaims(token, &claims, func(*jwt.Token) (any, error) {
		return []byte(os.Getenv("JWT_SECRET")), nil
	}, jwt.WithValidMethods([]string{"HS256"}), jwt.WithExpirationRequired())
	if err != nil {
		return 0, err
	}
	return strconv.Atoi(claims.Subject)
}
