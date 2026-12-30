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

	task, err := services.CreateTask(input)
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

	if err := c.ShouldBindJSON(&task.TaskInput); err != nil {
		sendError(c, http.StatusBadRequest, "Data task tidak valid")
		return
	}
	task, err = services.UpdateTask(task)
	if err != nil {
		sendSaveError(c, err)
		return
	}
	c.JSON(http.StatusOK, task)
}

func DeleteTask(c *gin.Context) {
	if err := services.DeleteTask(readID(c)); err != nil {
		sendError(c, http.StatusInternalServerError, "Gagal menghapus task")
		return
	}
	c.Status(http.StatusNoContent)
}

func readID(c *gin.Context) int {
	id, _ := strconv.Atoi(c.Param("id"))
	return id
}
