package routes

import (
	"github.com/gin-gonic/gin"

	"tatatugas/handlers"
	"tatatugas/middleware"
)

func Setup() *gin.Engine {
	router := gin.Default()
	api := router.Group("/api")
	api.GET("/captcha", handlers.GetCaptcha)
	api.POST("/login", handlers.Login)

	private := api.Group("", middleware.RequireLogin)
	private.GET("/users", handlers.GetUsers)
	private.GET("/tasks", handlers.GetTasks)
	private.GET("/tasks/:id", handlers.GetTask)
	private.POST("/tasks", handlers.CreateTask)
	private.PATCH("/tasks/:id", handlers.UpdateTask)
	private.PATCH("/tasks/:id/status", handlers.UpdateStatus)
	private.DELETE("/tasks/:id", handlers.DeleteTask)
	private.POST("/chat", handlers.AskChatbot)
	return router
}
