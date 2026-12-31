package services

import "github.com/mojocn/base64Captcha"

// gambar berisi 5 angka, jawabannya disimpan di memori server.
var captcha = base64Captcha.NewCaptcha(
	base64Captcha.NewDriverDigit(92, 300, 5, 0.6, 60),
	base64Captcha.DefaultMemStore,
)

// getCaptcha membuat gambar baru beserta id-nya.
func GetCaptcha() (id, image string, err error) {
	id, image, _, err = captcha.Generate()
	return id, image, err
}

// checkCaptcha mencocokkan jawaban, setiap captcha hanya bisa dipakai satu kali.
// memakai Store.Verify karena captcha.Verify meloloskan jawaban berisi spasi.
func CheckCaptcha(id, answer string) bool {
	return captcha.Store.Verify(id, answer, true)
}
