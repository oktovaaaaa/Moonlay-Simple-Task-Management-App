package routes

import (
	"github.com/gin-gonic/gin"

	"tatatugas/handlers"
	"tatatugas/middleware"
)

// setp mendaftarkan semua alamat API.
func Setup() *gin.Engine {
	router := gin.Default()
	api := router.Group("/api")
	api.POST("/login", handlers.Login)

	// semua alamat di bawah ini wajib login.
	private := api.Group("", middleware.RequireLogin)
	private.GET("/users", handlers.GetUsers)
	return router
}
