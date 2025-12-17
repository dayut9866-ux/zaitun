'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, FileText, Scale, AlertTriangle, CheckCircle, Users } from 'lucide-react'

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img
                src="/zaitun-logo.png"
                alt="ZAITUN Logo"
                className="h-10 w-auto mr-3"
              />
              <span className="text-2xl font-bold text-green-800">ZAITUN</span>
            </div>
            
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => window.history.back()}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="bg-green-100 text-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Syarat & Ketentuan <span className="text-green-700">ZAITUN</span>
          </h1>
          <p className="text-xl text-gray-600">
            Ketentuan penggunaan layanan dan website perkebunan kelapa sawit kami
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Terakhir diperbarui: 1 Januari 2024
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <FileText className="w-6 h-6 mr-3 text-green-600" />
                Pendahuluan
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Selamat datang di website dan layanan <strong>ZAITUN</strong>. Dokumen Syarat dan Ketentuan 
                ini mengatur penggunaan website, produk, dan layanan yang disediakan oleh <strong>ZAITUN</strong>, 
                perusahaan perkebunan kelapa sawit profesional yang berlokasi di Musi Banyuasin, Sumatera Selatan.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                Dengan mengakses atau menggunakan website dan layanan kami, Anda setuju untuk terikat 
                oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari 
                ketentuan ini, Anda tidak boleh menggunakan website atau layanan kami.
              </p>
            </CardContent>
          </Card>

          {/* Company Information */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Users className="w-6 h-6 mr-3 text-green-600" />
                Informasi Perusahaan
              </h2>
              <div className="space-y-4 text-gray-600">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900 mb-2"><strong>ZAITUN</strong> - Perkebunan Kelapa Sawit</p>
                  <p><strong>Nama Perusahaan:</strong> ZAITUN</p>
                  <p><strong>Alamat:</strong> DUSUN 4, Desa/Kelurahan Tenggulang Baru, Kec. Babat Supat, 
                  Kab. Musi Banyuasin, Provinsi Sumatera Selatan</p>
                  <p><strong>Email:</strong> info@zaitun-palmoil.com</p>
                  <p><strong>Telepon:</strong> +62 812-3456-7890</p>
                  <p><strong>Bidang Usaha:</strong> Perkebunan dan pengolahan kelapa sawit</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Services */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="w-6 h-6 mr-3 text-green-600" />
                Layanan Kami
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong>ZAITUN</strong> menyediakan layanan berikut:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Budidaya dan pengelolaan perkebunan kelapa sawit</li>
                  <li>Pengolahan hasil panen kelapa sawit</li>
                  <li>Konsultasi teknis pertanian</li>
                  <li>Pelatihan manajemen perkebunan</li>
                  <li>Penyediaan bibit kelapa sawit unggul</li>
                  <li>Layanan informasi melalui website resmi</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* User Obligations */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Scale className="w-6 h-6 mr-3 text-green-600" />
                Kewajiban Pengguna
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Sebagai pengguna website dan layanan <strong>ZAITUN</strong>, Anda setuju untuk:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Memberikan informasi yang akurat dan lengkap</li>
                  <li>Menjaga kerahasiaan informasi akses Anda</li>
                  <li>Tidak menggunakan website untuk tujuan ilegal atau tidak sah</li>
                  <li>Tidak mengganggu atau merusak sistem keamanan website</li>
                  <li>Mematuhi semua peraturan perundang-undangan yang berlaku</li>
                  <li>Tidak menyalin, mendistribusikan, atau mereproduksi konten tanpa izin</li>
                  <li>Menghormati hak kekayaan intelektual milik <strong>ZAITUN</strong></li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Kekayaan Intelektual</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Semua konten, materi, dan kekayaan intelektual di website <strong>ZAITUN</strong>, 
                  termasuk namun tidak terbatas pada:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Teks, gambar, video, dan grafis</li>
                  <li>Logo <strong>ZAITUN</strong> dan merek dagang</li>
                  <li>Desain dan tata letak website</li>
                  <li>Informasi teknis dan pertanian</li>
                  <li>Software dan kode pemrograman</li>
                </ul>
                <p>
                  adalah milik <strong>ZAITUN</strong> atau dilisensikan kepada kami dan dilindungi 
                  oleh hukum hak cipta, merek dagang, dan kekayaan intelektual lainnya.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-3 text-yellow-600" />
                Pembatasan Tanggung Jawab
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Website dan layanan <strong>ZAITUN</strong> disediakan "sebagaimana adanya" tanpa 
                  jaminan dalam bentuk apa pun. Sejauh diizinkan oleh hukum, <strong>ZAITUN</strong>:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, atau konsekuensial</li>
                  <li>Tidak menjamin keakuratan, kelengkapan, atau keandalan informasi</li>
                  <li>Tidak bertanggung jawab atas gangguan teknis atau kesalahan sistem</li>
                  <li>Tidak bertanggung jawab atas konten dari pihak ketiga yang terhubung dengan website kami</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Product and Service Terms */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ketentuan Produk dan Layanan</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Untuk produk kelapa sawit dan layanan pertanian <strong>ZAITUN</strong>:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Semua produk memenuhi standar kualitas yang ditetapkan</li>
                  <li>Harga dapat berubah sesuai kondisi pasar</li>
                  <li>Ketersediaan produk tergantung pada musim panen</li>
                  <li>Pemesanan dalam jumlah besar memerlukan perjanjian kontrak khusus</li>
                  <li>Biaya pengiriman ditanggung pembeli kecuali disepakati lain</li>
                  <li>Klaim kualitas harus disampaikan dalam waktu 7 hari sejak penerimaan</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ketentuan Pembayaran</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Syarat pembayaran untuk produk dan layanan <strong>ZAITUN</strong>:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Pembayaran dapat dilakukan melalui transfer bank atau metode yang disetujui</li>
                  <li>Pembayaran tunai untuk transaksi di bawah Rp 10.000.000</li>
                  <li>Uang muka minimum 50% untuk pemesanan khusus</li>
                  <li>Pelunasan sebelum pengiriman produk</li>
                  <li>Keterlambatan pembayaran akan dikenakan denda 2% per bulan</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Privasi dan Data Pribadi</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong>ZAITUN</strong> berkomitmen untuk melindungi privasi Anda. Penggunaan data pribadi 
                  Anda diatur oleh Kebijakan Privasi kami yang dapat diakses melalui link yang tersedia di website.
                </p>
                <p>
                  Dengan menggunakan website kami, Anda setuju dengan pengumpulan dan penggunaan data 
                  sesuai dengan Kebijakan Privasi yang berlaku.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pengakhiran Penggunaan</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong>ZAITUN</strong> berhak untuk:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Mengakhiri akses Anda ke website jika melanggar syarat dan ketentuan</li>
                  <li>Mengubah atau menghentikan layanan sewaktu-waktu dengan pemberitahuan</li>
                  <li>Membatasi akses untuk pemeliharaan sistem</li>
                </ul>
                <p>
                  Anda dapat berhenti menggunakan website kami kapan saja. Namun, ketentuan mengenai 
                  hak kekayaan intelektual dan pembatasan tanggung jawab akan tetap berlaku.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hukum yang Berlaku</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Syarat dan Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. 
                  Setiap sengketa yang timbul dari atau berhubungan dengan ketentuan ini akan diselesaikan 
                  melalui perundingan baik-baik.
                </p>
                <p>
                  Jika perundingan tidak mencapai kesepakatan, sengketa akan diselesaikan melalui 
                  pengadilan yang berwenang di Kabupaten Musi Banyuasin, Provinsi Sumatera Selatan.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900"><strong>ZAITUN</strong></p>
                  <p>Email: legal@zaitun-palmoil.com</p>
                  <p>Telepon: +62 812-3456-7890</p>
                  <p>Alamat: DUSUN 4, Desa Tenggulang Baru, Kec. Babat Supat, 
                  Kab. Musi Banyuasin, Provinsi Sumatera Selatan</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Agreement */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Persetujuan</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Dengan menggunakan website <strong>ZAITUN</strong>, Anda menyatakan bahwa:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Anda telah membaca, memahami, dan menyetujui Syarat dan Ketentuan ini</li>
                  <li>Anda berusia minimal 18 tahun atau memiliki izin dari orang tua/wali</li>
                  <li>Anda memiliki kapasitas hukum untuk mengikatkan diri dalam perjanjian</li>
                  <li>Informasi yang Anda berikan adalah akurat dan lengkap</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <Button 
            onClick={() => window.location.href = '/'}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            Kembali ke Beranda
          </Button>
          <p className="text-gray-500 text-sm mt-4">
            &copy; 2024 ZAITUN. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}