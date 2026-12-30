package handlers

import "github.com/gin-gonic/gin"

// sendError dipakai semua handler supaya bentuk pesan error selalu sama.
func sendError(c *gin.Context, status int, message string) {
	c.JSON(status, gin.H{"error": message})
}
