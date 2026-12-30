package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"tatatugas/services"
)

func Login(c *gin.Context) {
	var input struct {
		Username string `json:"username" binding:"required"`
		Password string `json:"password" binding:"required"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		sendError(c, http.StatusBadRequest, "Username dan password wajib diisi")
		return
	}
	token, user, err := services.Login(input.Username, input.Password)
	if err != nil {
		sendError(c, http.StatusUnauthorized, "Username atau password salah")
		return
	}
	c.JSON(http.StatusOK, gin.H{"token": token, "user": user})
}
