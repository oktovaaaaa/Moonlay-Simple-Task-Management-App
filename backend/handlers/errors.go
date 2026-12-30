package handlers

import(
	 "errors"
	 "net/http"
	 "github.com/gin-gonic/gin"
	"gorm.io/gorm"
)


// sendError dipakai semua handler supaya bentuk pesan error selalu sama.
func sendError(c *gin.Context, status int, message string) {
	c.JSON(status, gin.H{"error": message})
}

func sendSaveError(c * gin.Context, err error){
	if errors.Is(err, gorm.ErrForeignKeyViolated){
		sendError(c, http.StatusBadRequest, "Assignee tidak ditemukan")
		return
	}
	sendError(c, http.StatusInternalServerError, "Gagal menyimpan task")
}