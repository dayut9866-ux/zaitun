'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Shield, Eye, Database, Lock, UserCheck } from 'lucide-react'

export default function PrivacyPolicy() {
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
            <Shield className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Kebijakan Privasi <span className="text-green-700">ZAITUN</span>
          </h1>
          <p className="text-xl text-gray-600">
            Perlindungan data dan privasi Anda adalah prioritas kami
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
                <Eye className="w-6 h-6 mr-3 text-green-600" />
                Pendahuluan
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Selamat datang di Kebijakan Privasi <strong>ZAITUN</strong>. Kami adalah perusahaan perkebunan 
                kelapa sawit profesional yang berkomitmen untuk melindungi privasi dan data pribadi Anda. 
                Dokumen ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi 
                pribadi yang Anda berikan kepada kami melalui website dan layanan kami.
              </p>
            </CardContent>
          </Card>

          {/* Data Collection */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Database className="w-6 h-6 mr-3 text-green-600" />
                Pengumpulan Data
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Kami dapat mengumpulkan jenis informasi berikut:
                </p>
                <div className="ml-6 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">Informasi Pribadi</h4>
                    <p className="text-sm">Nama, alamat email, nomor telepon, alamat fisik</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Informasi Teknis</h4>
                    <p className="text-sm">Alamat IP, jenis browser, sistem operasi, data penggunaan website</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Informasi Bisnis</h4>
                    <p className="text-sm">Nama perusahaan, jabatan, kebutuhan layanan (untuk klien bisnis)</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Usage */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <UserCheck className="w-6 h-6 mr-3 text-green-600" />
                Penggunaan Data
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Kami menggunakan informasi yang dikumpulkan untuk:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Menyediakan layanan dan informasi yang Anda minta</li>
                  <li>Merespons pertanyaan dan permintaan Anda</li>
                  <li>Mengirimkan informasi tentang produk dan layanan kami</li>
                  <li>Meningkatkan kualitas layanan dan website kami</li>
                  <li>Mematuhi kewajiban hukum dan peraturan yang berlaku</li>
                  <li>Keperluan analisis bisnis dan penelitian internal</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Lock className="w-6 h-6 mr-3 text-green-600" />
                Perlindungan Data
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong>ZAITUN</strong> berkomitmen untuk melindungi data pribadi Anda dengan:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Enkripsi data selama transmisi dan penyimpanan</li>
                  <li>Akses terbatas ke data pribadi hanya untuk staf yang berwenang</li>
                  <li>Firewall dan sistem keamanan yang mutakhir</li>
                  <li>Audit keamanan berkala untuk memastikan perlindungan data</li>
                  <li>Kebijakan retensi data yang jelas dan terstruktur</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Third Party Sharing */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Berbagi Data dengan Pihak Ketiga</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Kami tidak menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga 
                  untuk keperluan pemasaran tanpa persetujuan Anda. Kami hanya akan membagikan data Anda:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Dengan persetujuan eksplisit dari Anda</li>
                  <li>Kepada penyedia layanan yang membantu operasional bisnis kami</li>
                  <li>Jika diwajibkan oleh hukum atau peraturan yang berlaku</li>
                  <li>Untuk melindungi hak, properti, atau keselamatan <strong>ZAITUN</strong> atau pelanggan kami</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* User Rights */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Anda sebagai Pengguna</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Sebagai pemilik data, Anda memiliki hak untuk:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Mengakses data pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbaiki data yang tidak akurat atau tidak lengkap</li>
                  <li>Menghapus data pribadi Anda (dalam batas yang diizinkan oleh hukum)</li>
                  <li>Menolak pemrosesan data pribadi untuk tujuan tertentu</li>
                  <li>Meminta salinan data pribadi Anda</li>
                  <li>Menarik persetujuan yang telah diberikan</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Kebijakan Cookie</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Website <strong>ZAITUN</strong> menggunakan cookie untuk:
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Mengingat preferensi dan pengaturan Anda</li>
                  <li>Menganalisis traffic dan penggunaan website</li>
                  <li>Menyediakan konten yang dipersonalisasi</li>
                  <li>Meningkatkan pengalaman pengguna secara keseluruhan</li>
                </ul>
                <p>
                  Anda dapat mengontrol penggunaan cookie melalui pengaturan browser Anda.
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
                  Jika Anda memiliki pertanyaan tentang Kebijakan Privasi kami atau ingin 
                  menggunakan hak privasi Anda, silakan hubungi kami:
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-900"><strong>ZAITUN</strong></p>
                  <p>Email: privacy@zaitun-palmoil.com</p>
                  <p>Telepon: +62 812-3456-7890</p>
                  <p>Alamat: DUSUN 4, Desa Tenggulang Baru, Kec. Babat Supat, 
                  Kab. Musi Banyuasin, Provinsi Sumatera Selatan</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Policy Updates */}
          <Card className="border-green-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pembaruan Kebijakan</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong>ZAITUN</strong> dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. 
                  Perubahan akan diposting di halaman ini dengan tanggal "Terakhir diperbarui" yang baru. 
                  Kami mendorong Anda untuk meninjau kebijakan ini secara berkala.
                </p>
                <p>
                  Perubahan materi akan berlaku efektif 30 hari setelah diposting. 
                  Penggunaan website kami yang berkelanjutan setelah perubahan menunjukkan 
                  penerimaan Anda terhadap kebijakan yang diperbarui.
                </p>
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