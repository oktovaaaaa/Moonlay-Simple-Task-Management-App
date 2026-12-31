package handlers

import (
	"errors"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"

	"tatatugas/services"
)

func AskChatbot(c *gin.Context) {
	var input struct {
		Question string `json:"question" binding:"required,max=500"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		sendError(c, http.StatusBadRequest, "Pertanyaan wajib diisi, paling panjang 500 karakter")
		return
	}
	answer, err := services.AskChatbot(c.Request.Context(), c.GetInt("userID"), input.Question)
	if errors.Is(err, services.ErrNoAPIKey) {
		sendError(c, http.StatusServiceUnavailable, "Asisten AI belum aktif. Isi GEMINI_API_KEY di backend/.env")
		return
	}
	if err != nil {
		log.Println("Chatbot gagal:", err)
		sendError(c, http.StatusBadGateway, "Asisten AI sedang sibuk, coba lagi dalam 1 menit")
		return
	}
	c.JSON(http.StatusOK, gin.H{"answer": answer})
}
