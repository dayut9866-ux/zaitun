'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Menu, X, Leaf, TreePine, Droplets, Award, Users, Globe, Phone, Mail, MapPin } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors">Beranda</a>
              <a href="/about" className="text-gray-700 hover:text-green-600 transition-colors">Tentang</a>
              <a href="#services" className="text-gray-700 hover:text-green-600 transition-colors">Layanan</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">Kontak</a>
              <a href="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-700 hover:text-green-600 transition-colors">Terms</a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-green-600">Beranda</a>
              <a href="/about" className="block px-3 py-2 text-gray-700 hover:text-green-600">Tentang</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-green-600">Layanan</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-green-600">Kontak</a>
              <a href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-green-600">Privacy</a>
              <a href="/terms" className="block px-3 py-2 text-gray-700 hover:text-green-600">Terms</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">
                <Leaf className="w-4 h-4 mr-2" />
                Perkebunan Kelapa Sawit Profesional
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                <span className="text-green-700">ZAITUN</span> - Kualitas Terbaik dalam Perkebunan Kelapa Sawit
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Kami adalah produsen kelapa sawit terkemuka yang berkomitmen untuk memberikan kualitas tertinggi 
                dengan praktik pertanian berkelanjutan dan inovatif di Musi Banyuasin, Sumatera Selatan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                  Hubungi Kami
                </Button>
                <Button variant="outline" size="lg" className="border-green-600 text-green-600 hover:bg-green-50">
                  Pelajari Lebih Lanjut
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-yellow-50 rounded-2xl p-8 shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                      <TreePine className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-gray-900">1000+ Hektar</h3>
                    <p className="text-sm text-gray-600">Luas Perkebunan</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-yellow-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                      <Award className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Sertifikasi</h3>
                    <p className="text-sm text-gray-600">Standar Internasional</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                      <Droplets className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Berkelanjutan</h3>
                    <p className="text-sm text-gray-600">Praktik Ramah Lingkungan</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-yellow-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                      <Users className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-gray-900">500+ Karyawan</h3>
                    <p className="text-sm text-gray-600">Tim Profesional</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tentang <span className="text-green-700">ZAITUN</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perusahaan perkebunan kelapa sawit terpercaya dengan komitmen terhadap kualitas dan keberlanjutan
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Sejarah & Visi Kami</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                ZAITUN didirikan dengan visi untuk menjadi produsen kelapa sawit terkemuka yang menggabungkan 
                tradisi pertanian dengan teknologi modern. Kami berlokasi di Dusun 4, Desa Tenggulang Baru, 
                Kecamatan Babat Supat, Kabupaten Musi Banyuasin, Provinsi Sumatera Selatan.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dengan pengalaman bertahun-tahun dalam industri perkebunan, kami telah mengembangkan metode 
                pertanian yang berkelanjutan yang tidak hanya menghasilkan produk berkualitas tinggi tetapi juga 
                menjaga keseimbangan ekosistem.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-green-200">
                  <CardContent className="p-4 text-center">
                    <Globe className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Global Reach</h4>
                    <p className="text-sm text-gray-600">Pasar Internasional</p>
                  </CardContent>
                </Card>
                <Card className="border-yellow-200">
                  <CardContent className="p-4 text-center">
                    <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Quality First</h4>
                    <p className="text-sm text-gray-600">Standar Tertinggi</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Praktik Berkelanjutan</h4>
                    <p className="text-gray-600">Kami menerapkan praktik pertanian yang ramah lingkungan dan berkelanjutan untuk menjaga kesehatan tanah dan ekosistem.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-600 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Pemberdayaan Masyarakat</h4>
                    <p className="text-gray-600">Kami berkomitmen untuk memberdayakan masyarakat lokal dan menciptakan lapangan kerja yang berkelanjutan.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Kualitas Premium</h4>
                    <p className="text-gray-600">Produk kami memenuhi standar kualitas internasional dan telah tersertifikasi secara resmi.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan <span className="text-green-700">Unggulan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solusi lengkap untuk kebutuhan perkebunan kelapa sawit Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow border-green-200">
              <CardContent className="p-6">
                <div className="bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <TreePine className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Budidaya Kelapa Sawit</h3>
                <p className="text-gray-600 mb-4">
                  Layanan budidaya kelapa sawit profesional dengan metode terbaru dan praktik berkelanjutan.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><Leaf className="w-4 h-4 mr-2 text-green-600" /> Pembibitan unggul</li>
                  <li className="flex items-center"><Leaf className="w-4 h-4 mr-2 text-green-600" /> Perawatan optimal</li>
                  <li className="flex items-center"><Leaf className="w-4 h-4 mr-2 text-green-600" /> Panen berkualitas</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-yellow-200">
              <CardContent className="p-6">
                <div className="bg-yellow-100 text-yellow-600 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Droplets className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Pengolahan Minyak</h3>
                <p className="text-gray-600 mb-4">
                  Fasilitas pengolahan modern untuk menghasilkan minyak kelapa sawit berkualitas premium.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><Droplets className="w-4 h-4 mr-2 text-yellow-600" /> Teknologi canggih</li>
                  <li className="flex items-center"><Droplets className="w-4 h-4 mr-2 text-yellow-600" /> Kontrol kualitas ketat</li>
                  <li className="flex items-center"><Droplets className="w-4 h-4 mr-2 text-yellow-600" /> Produk bersertifikasi</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-green-200">
              <CardContent className="p-6">
                <div className="bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Konsultasi & Pelatihan</h3>
                <p className="text-gray-600 mb-4">
                  Layanan konsultasi dan pelatihan untuk pengembangan perkebunan kelapa sawit berkelanjutan.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center"><Globe className="w-4 h-4 mr-2 text-green-600" /> Manajemen perkebunan</li>
                  <li className="flex items-center"><Globe className="w-4 h-4 mr-2 text-green-600" /> Sertifikasi pertanian</li>
                  <li className="flex items-center"><Globe className="w-4 h-4 mr-2 text-green-600" /> Pengembangan bisnis</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hubungi <span className="text-green-700">ZAITUN</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami siap membantu kebutuhan perkebunan kelapa sawit Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 text-green-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Alamat</h4>
                    <p className="text-gray-600">
                      DUSUN 4, Desa/Kelurahan Tenggulang Baru<br />
                      Kec. Babat Supat, Kab. Musi Banyuasin<br />
                      Provinsi Sumatera Selatan
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-100 text-yellow-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Telepon</h4>
                    <p className="text-gray-600">+62 812-3456-7890</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 text-green-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">info@zaitun-palmoil.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-yellow-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Jam Operasional</h4>
                <p className="text-gray-600">
                  Senin - Jumat: 08:00 - 17:00<br />
                  Sabtu: 08:00 - 12:00<br />
                  Minggu: Tutup
                </p>
              </div>
            </div>

            <div>
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subjek
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Subjek pesan"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pesan
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Tulis pesan Anda di sini..."
                    />
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Kirim Pesan
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img
                  src="/zaitun-logo.png"
                  alt="ZAITUN Logo"
                  className="h-8 w-auto mr-3"
                />
                <span className="text-xl font-bold">ZAITUN</span>
              </div>
              <p className="text-gray-400 text-sm">
                Perkebunan kelapa sawit profesional yang berkomitmen terhadap kualitas dan keberlanjutan.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Budidaya Kelapa Sawit</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pengolahan Minyak</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Konsultasi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pelatihan</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/about" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Layanan</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> Musi Banyuasin, Sumatera Selatan</li>
                <li className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +62 812-3456-7890</li>
                <li className="flex items-center"><Mail className="w-4 h-4 mr-2" /> info@zaitun-palmoil.com</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 ZAITUN. All rights reserved. | Perkebunan Kelapa Sawit Profesional</p>
          </div>
        </div>
      </footer>
    </div>
  )
}