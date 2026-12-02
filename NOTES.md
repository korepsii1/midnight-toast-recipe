# Midnight Toast Recipe — build notes

Bounty: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226 ($2, winner takes all).
Entry: `main.ts` writes the fixed recipe text to `/output/entry.txt` (555 chars, 557 bytes UTF-8).
Gate: 1–600 chars, UTF-8, not whitespace-only. 1 slice bread + 3 pantry ingredients
(butter, instant coffee, sugar) — inside the max-4 cap.

## Gemini combo

- **gemini-3.5-flash: GAGAL total (4x percobaan)** — HTTP 503, lalu 429 (rate limit),
  lalu 429 lagi setelah jeda 60 dtk, lalu 503 lagi setelah jeda 90 dtk. Tidak pernah
  mengembalikan satu token pun. Fallback sesuai brief: gemini-3-flash-preview
  dipakai untuk semua putaran.
- **gemini-3-flash-preview, putaran 1** — 3 varian: (1) The Umami Bee
  (miso-butter-honey-chili flakes), (2) The Kimchi Cream Crunch (mayo-kimchi-soy-sesame),
  (3) The Velvet Halva Toast (tahini-maple-cinnamon-salt).
- **gemini-3-flash-preview, putaran 2 (fallback batch)** — 3 varian: (4) The Sizzling
  Frost (Greek yogurt-chili crisp-lemon), (5) The Pub Crunch (PB-pretzels-Sriracha),
  (6) The Espresso Sun (butter-instant coffee-sugar, caramelised brûlée crust).
- **Review/optimasi (gemini-3-flash-preview)** — dari 3 finalis (Umami Bee, Velvet
  Halva, Espresso Sun) dipilih **Espresso Sun**: bahan paling sedikit untuk hasil
  paling sophisticated; teknik panas mengubah pantry biasa jadi kerak karamel
  "glass-like" — paling inventif dan paling memuaskan untuk craving tengah malam.

## Saran dipakai / ditolak

- DIPAKAI: Espresso Sun sebagai pemenang + rewrite hasil review (paste digambarkan
  "gritty, dark", kerak "glass-like caramel crust", rest 30 detik sampai shell mengeras).
- DIPAKAI (modifikasi saya): penutup "One bite: dark, buttery, faintly bitter — a
  coffee-shop dessert hiding on a slice of toast" (dari ide asli "coffee cake met a
  crème brûlée") — memperkuat kriteria 2 (mouthwatering) tanpa menambah bahan.
- DIPAKAI (modifikasi saya): waktu eksplisit "60-90 seconds" di langkah 3 + "dry pan
  over medium heat" — memperkuat kriteria 5 (detail/kuantitas) dan 4 (aman untuk pemula).
- DITOLAK: Umami Bee — kuat, tapi miso bukan pantry "biasa" untuk semua orang dan
  kombinasi miso-honey sudah cukup dikenal (kurang kejutan vs Espresso Sun).
- DITOLAK: Velvet Halva — vivid ("sesame fudge"), tapi hanya olesan tanpa teknik;
  kalah inventif dari kerak karamel Espresso Sun.
- DITOLAK: Kimchi Cream Crunch — savoury kuat, tapi kimchi-mayo sudah umum; aroma
  fermentasi berisiko kalah selera di juri "hungry food editor" tengah malam.
- DITOLAK: Sizzling Frost — kontras panas-dingin inventif, tapi chili crisp kurang
  universal sebagai pantry staple dan yogurt dingin di atas roti panas berisiko
  terbaca "aneh" bukan "lezat".
- DITOLAK: Pub Crunch — fun tapi lebih terasa snack hack (pretzel + PB) daripada resep;
  Sriracha di atas pretzel kurang elegan dibanding pesaing.

## Validasi lokal

Kit ini TIDAK punya grade-local (RULES.txt: "There is no local grade of this
competition: the server grades every entry"). Validasi yang dilakukan: driver
process lokal — `node main.ts` dijalankan 2x (seperti grader), output dibandingkan
byte-identical, gate diperiksa (UTF-8, 555 karakter, bukan whitespace).
