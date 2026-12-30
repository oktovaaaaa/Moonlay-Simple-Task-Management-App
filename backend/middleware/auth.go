package middleware

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"

	"tatatugas/services"
)

// tolak request tanpa token benar
func RequireLogin(c *gin.Context) {
	token := strings.TrimPrefix(c.GetHeader("Authorization"), "Bearer ")
	if services.CheckToken(token) != nil {
		c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Silakan login dulu"})
	}
}
