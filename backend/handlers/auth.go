package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"tatatugas/services"
)

func GetCaptcha(c *gin.Context) {
	id, image, err := services.GetCaptcha()
	if err != nil {
		sendError(c, http.StatusInternalServerError, "Gagal membuat captcha")
		return
	}
	c.JSON(http.StatusOK, gin.H{"id": id, "image": image})
}

func Login(c *gin.Context) {
	var input struct {
		Username      string `json:"username" binding:"required"`
		Password      string `json:"password" binding:"required"`
		CaptchaID     string `json:"captcha_id" binding:"required"`
		CaptchaAnswer string `json:"captcha_answer" binding:"required"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		sendError(c, http.StatusBadRequest, "Username, password, dan captcha wajib diisi")
		return
	}
	if !services.CheckCaptcha(input.CaptchaID, input.CaptchaAnswer) {
		sendError(c, http.StatusBadRequest, "Kode captcha salah")
		return
	}
	token, user, err := services.Login(input.Username, input.Password)
	if err != nil {
		sendError(c, http.StatusUnauthorized, "Username atau password salah")
		return
	}
	c.JSON(http.StatusOK, gin.H{"token": token, "user": user})
}
