package handlers

import (
	"net/http"
	"strconv"

	"tatatugas/models"
	"tatatugas/services"

	"github.com/gin-gonic/gin"
)

func GetTasks(c *gin.Context) {
	tasks, err := services.GetTasks()
	if err != nil {
		sendError(c, http.StatusInternalServerError, "Gagal mengambil task")
		return
	}
	c.JSON(http.StatusOK, tasks)
}

func GetTask(c *gin.Context) {
	task, err := services.GetTask(readID(c))
	if err != nil {
		sendError(c, http.StatusNotFound, "Task tidak ditemukan")
		return
	}
	c.JSON(http.StatusOK, task)
}

func CreateTask(c *gin.Context) {
	var input models.TaskInput
	if err := c.ShouldBindJSON(&input); err != nil {
		sendError(c, http.StatusBadRequest, "Data task tidak valid")
		return
	}

	task, err := services.CreateTask(input, c.GetInt("userID"))
	if err != nil {
		sendSaveError(c, err)
		return
	}
	c.JSON(http.StatusCreated, task)
}

func UpdateTask(c *gin.Context) {
	task, err := services.GetTask(readID(c))
	if err != nil {
		sendError(c, http.StatusNotFound, "Task tidak ditemukan")
		return
	}
	if task.CreatedByID != c.GetInt("userID") {
		sendError(c, http.StatusForbidden, "Hanya pembuat task yang bisa mengedit")
		return
	}

	if err := c.ShouldBindJSON(&task.TaskInput); err != nil {
		sendError(c, http.StatusBadRequest, "Data task tidak valid")
		return
	}
	saveTask(c, task)
}

func UpdateStatus(c *gin.Context) {
	task, err := services.GetTask(readID(c))
	if err != nil {
		sendError(c, http.StatusNotFound, "Task tidak ditemukan")
		return
	}
	if !task.CanChangeStatus(c.GetInt("userID")) {
		sendError(c, http.StatusForbidden, "Hanya pembuat dan assignee yang bisa mengubah status")
		return
	}

	var input models.StatusInput
	if err := c.ShouldBindJSON(&input); err != nil {
		sendError(c, http.StatusBadRequest, "Status tidak valid")
		return
	}
	task.Status = input.Status
	saveTask(c, task)
}

func DeleteTask(c *gin.Context) {
	task, err := services.GetTask(readID(c))
	if err != nil {
		sendError(c, http.StatusNotFound, "Task tidak ditemukan")
		return
	}
	if task.CreatedByID != c.GetInt("userID") {
		sendError(c, http.StatusForbidden, "Hanya pembuat task yang bisa menghapus")
		return
	}
	if err := services.DeleteTask(task.ID); err != nil {
		sendError(c, http.StatusInternalServerError, "Gagal menghapus task")
		return
	}
	c.Status(http.StatusNoContent)
}

func saveTask(c *gin.Context, task models.Task) {
	task, err := services.UpdateTask(task)
	if err != nil {
		sendSaveError(c, err)
		return
	}
	c.JSON(http.StatusOK, task)
}

func readID(c *gin.Context) int {
	id, _ := strconv.Atoi(c.Param("id"))
	return id
}
