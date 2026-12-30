package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"tatatugas/services"
)

func GetUsers(c *gin.Context) {
	users, err := services.GetUsers()
	if err != nil {
		sendError(c, http.StatusInternalServerError, "Gagal mengambil user")
		return
	}
	c.JSON(http.StatusOK, users)
}
