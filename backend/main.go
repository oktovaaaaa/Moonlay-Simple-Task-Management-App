package main

import (
	"log"
	"os"

	"github.com/joho/godotenv"

	"tatatugas/database"
	"tatatugas/routes"
)

func main() {
	godotenv.Load()
	if os.Getenv("JWT_SECRET") == "" {
		log.Fatal("JWT_SECRET belum diisi di file .env")
	}
	if err := database.Connect(); err != nil {
		log.Fatal("Gagal tersambung ke database: ", err)
	}
	log.Println("Database tersambung")
	if err := database.AddDemoData(); err != nil {
		log.Fatal("Gagal mengisi data contoh: ", err)
	}
	log.Fatal(routes.Setup().Run())
}
