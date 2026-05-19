# 🛡️ Panduan Keamanan Next.js (Security Best Practices)

Dokumen ini berisi panduan praktis dan best practices untuk mengamankan aplikasi Next.js Anda (saat ini menggunakan versi 16.x) agar terlindungi dari berbagai celah keamanan (*vulnerabilities*) modern.

---

## 🚀 1. Selalu Jaga Next.js & Dependencies Tetap Update

Ini adalah langkah pertahanan pertama dan paling krusial. Sebagian besar celah keamanan kritis yang ditemukan di Next.js langsung ditambal oleh tim Next.js (Vercel) lewat patch rilis terbaru.

### Tindakan Nyata:
* **Gunakan Patch Rilis Terbaru:** Selalu perbarui Next.js ke versi minor/patch terbaru yang stabil.
* **Audit Secara Berkala:** Jalankan perintah audit keamanan secara rutin di folder proyek Anda:
  ```bash
  npm audit
  # atau jika menggunakan pnpm:
  pnpm audit
  ```
* **Gunakan Bot Otomatis:** Pasang **Dependabot** (di GitHub) atau **Snyk** untuk memberikan *pull request* otomatis setiap kali ada pustaka (*library*) yang memiliki celah keamanan terdeteksi.

---

## 🔐 2. Jangan Mengandalkan Middleware Sebagai Satu-satunya Dinding Pertahanan (Auth)

Middleware hanyalah "pintu depan" untuk routing/navigasi. Ada beberapa celah keamanan (*vulnerability bypass*) di mana penyerang bisa memanipulasi *header* atau *request path* untuk melewati Middleware.

### Tindakan Nyata:
* **Verifikasi Ganda di Sisi Server (Double-Check):** Selalu lakukan pemeriksaan sesi (*session validation*) dan hak akses (*authorization check*) langsung di dalam:
  1. **Server Components (RSC):** Sebelum merender data sensitif.
  2. **Server Actions:** Di baris pertama fungsi sebelum memproses data.
  3. **Route Handlers (API):** Sebelum merespon *request*.
  
* *Contoh Aman pada Server Action:*
  ```typescript
  // app/actions/update-profile.ts
  'use server'

  import { verifySession } from '@/lib/auth';
  import { redirect } from 'next/navigation';

  export async function updateProfile(formData: FormData) {
    // 1. WAJIB: Cek autentikasi di dalam Action
    const session = await verifySession();
    if (!session || session.role !== 'admin') {
      throw new Error('Unauthorized access');
    }

    // 2. Proses update data...
  }
  ```

---

## 🧪 3. Perlakukan Server Actions Seperti API Endpoint (Validasi Input)

Server Actions adalah endpoint POST tersembunyi. Meskipun ditulis seperti fungsi JavaScript biasa di sisi server, penyerang bisa memanggil Server Actions tersebut secara langsung menggunakan *tool* seperti `curl` atau Postman dengan data apa pun yang mereka inginkan.

### Tindakan Nyata:
* **Gunakan Zod untuk Validasi Skema:** Jangan pernah memercayai input dari *client*. Validasi setiap data masuk menggunakan pustaka skema seperti **Zod**.
* **Batasi Ukuran Payload:** Pastikan Anda membatasi ukuran input untuk menghindari serangan *Denial of Service* (DoS) berbasis memori.

* *Contoh implementasi Zod:*
  ```typescript
  import { z } from 'zod';

  const schema = z.object({
    userId: z.string().uuid(),
    email: z.string().email(),
    age: z.number().min(18),
  });

  export async function updateUser(rawData: unknown) {
    // Validasi input
    const validatedData = schema.safeParse(rawData);
    if (!validatedData.success) {
      return { error: 'Invalid input data' };
    }
    
    // Gunakan validatedData.data yang sudah aman...
  }
  ```

---

## 🚫 4. Hindari Kebocoran Data Sensitif (Environment Variables & Taint API)

Secara bawaan, Next.js melindungi variabel lingkungan (*environment variables*) di server agar tidak bocor ke browser.

### Tindakan Nyata:
* **Hati-hati dengan Prefix `NEXT_PUBLIC_`:**  
  Variabel yang diawali dengan `NEXT_PUBLIC_` akan dibundel ke dalam kode JavaScript sisi *client* dan bisa dilihat oleh siapapun. **JANGAN PERNAH** menaruh *Private API Key*, *Database Password*, atau *JWT Secret* menggunakan prefix ini.
* **Gunakan React Taint API (Fitur Baru):**  
  Jika Anda menggunakan Next.js App Router, Anda bisa mencegah objek sensitif (seperti data *user record* dari database yang berisi *password hash*) tidak sengaja dikirim ke Client Component menggunakan fungsi `taint`.
  ```typescript
  import { experimental_taintObjectReference } from 'react';

  export async function getUserData(id: string) {
    const user = await db.user.findUnique({ where: { id } });
    
    // Cegah objek utuh user terkirim ke client component secara tidak sengaja
    experimental_taintObjectReference(
      'Jangan kirim seluruh data user ke Client Component!',
      user
    );
    
    return user;
  }
  ```

---

## 🌐 5. Terapkan Content Security Policy (CSP) yang Ketat

Serangan *Cross-Site Scripting* (XSS) adalah salah satu jenis serangan paling sering yang memanfaatkan injeksi skrip berbahaya ke halaman web Anda. Dengan CSP yang ketat, Anda bisa memberi tahu browser skrip mana saja yang boleh dijalankan.

### Tindakan Nyata:
* Implementasikan **nonce-based CSP** di `middleware.ts` Anda untuk memastikan hanya skrip terpercaya yang diizinkan berjalan.
* Blokir koneksi ke domain asing yang tidak dikenal (*connect-src*).

---

## 🛡️ 6. Lindungi API dari Abuse (Rate Limiting)

Next.js mempermudah pembuatan API, tetapi tanpa perlindungan, API tersebut rentan terhadap *brute-force* atau serangan *spam*.

### Tindakan Nyata:
* Terapkan **Rate Limiting** menggunakan pustaka seperti `lru-cache` untuk aplikasi skala kecil, atau layanan berbasis Redis seperti **Upstash** jika dideploy di lingkungan serverless/edge.
* Jika Anda dideploy di Vercel atau Cloudflare, aktifkan fitur Web Application Firewall (WAF) dan Rate Limiting bawaan di tingkat CDN untuk menyaring trafik berbahaya sebelum menyentuh server aplikasi Anda.
