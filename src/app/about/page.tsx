'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, TreePine, Users, Award, Globe, Target, Heart, MapPin } from 'lucide-react'

export default function AboutPage() {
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
              <Button variant="ghost" onClick={() => window.location.href = '/'}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-green-100 text-green-800 hover:bg-green-100 text-sm px-4 py-2">
              Tentang Perusahaan
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Mengenal <span className="text-green-700">ZAITUN</span> Lebih Dekat
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Perusahaan perkebunan kelapa sawit profesional yang berkomitmen terhadap kualitas premium, 
              keberlanjutan, dan pemberdayaan masyarakat di Sumatera Selatan
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="bg-gradient-to-br from-green-100 to-yellow-50 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="bg-green-600 text-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <TreePine className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Didirikan Sejak 2010</h3>
                  <p className="text-gray-600 mb-6">
                    Lebih dari satu dekade pengalaman dalam industri perkebunan kelapa sawit
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-3xl font-bold text-green-700">1000+</div>
                      <div className="text-sm text-gray-600">Hektar Lahan</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-3xl font-bold text-yellow-700">500+</div>
                      <div className="text-sm text-gray-600">Karyawan</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Sejarah Perjalanan Kami</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong>ZAITUN</strong> didirikan pada tahun 2010 dengan visi untuk menjadi produsen 
                  kelapa sawit terkemuka yang menggabungkan tradisi pertanian lokal dengan teknologi modern. 
                  Berlokasi di Dusun 4, Desa Tenggulang Baru, Kecamatan Babat Supat, Kabupaten Musi Banyuasin, 
                  Provinsi Sumatera Selatan, kami telah tumbuh menjadi perusahaan yang dihormati dalam industri ini.
                </p>
                <p>
                  Dari awalnya hanya mengelola 100 hektar lahan, kini <strong>ZAITUN</strong> mengelola lebih 
                  dari 1000 hektar perkebunan kelapa sawit dengan kualitas premium yang diekspor ke berbagai negara.
                </p>
                <p>
                  Keberhasilan kami didasari oleh komitmen kuat terhadap praktik pertanian berkelanjutan, 
                  kualitas produk yang konsisten, dan tanggung jawab sosial terhadap masyarakat sekitar.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nilai-Nilai <span className="text-green-700">Perusahaan</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Prinsip yang memandu setiap keputusan dan tindakan kami
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center hover:shadow-xl transition-shadow border-green-200">
                <CardContent className="p-6">
                  <div className="bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Kualitas Premium</h3>
                  <p className="text-sm text-gray-600">
                    Standar kualitas tertinggi dalam setiap aspek produksi
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow border-green-200">
                <CardContent className="p-6">
                  <div className="bg-yellow-100 text-yellow-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Keberlanjutan</h3>
                  <p className="text-sm text-gray-600">
                    Praktik pertanian yang ramah lingkungan dan berkelanjutan
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow border-green-200">
                <CardContent className="p-6">
                  <div className="bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Pemberdayaan</h3>
                  <p className="text-sm text-gray-600">
                    Meningkatkan kesejahteraan masyarakat lokal
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow border-green-200">
                <CardContent className="p-6">
                  <div className="bg-yellow-100 text-yellow-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Integritas</h3>
                  <p className="text-sm text-gray-600">
                    Transparansi dan kejujuran dalam setiap operasi
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <Card className="border-green-200">
              <CardContent className="p-8">
                <div className="bg-green-100 text-green-600 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Visi Kami</h3>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi produsen kelapa sawit terkemuka di Indonesia yang menggabungkan 
                  keunggulan kualitas, keberlanjutan lingkungan, dan tanggung jawab sosial 
                  untuk menciptakan nilai berkelanjutan bagi semua pemangku kepentingan.
                </p>
              </CardContent>
            </Card>

            <Card className="border-yellow-200">
              <CardContent className="p-8">
                <div className="bg-yellow-100 text-yellow-600 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Misi Kami</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    Menghasilkan produk kelapa sawit berkualitas premium
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    Menerapkan praktik pertanian berkelanjutan
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    Memberdayakan masyarakat lokal
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    Berinovasi dalam teknologi pertanian
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Location */}
          <Card className="border-green-200 mb-20">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Lokasi Strategis</h3>
                <p className="text-gray-600">
                  Posisi geografis yang ideal untuk perkebunan kelapa sawit berkualitas
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <MapPin className="w-6 h-6 text-green-600 mr-3" />
                      <h4 className="font-bold text-gray-900">Alamat Kantor Pusat</h4>
                    </div>
                    <address className="text-gray-600 not-italic leading-relaxed">
                      <strong>ZAITUN</strong><br />
                      DUSUN 4, Desa/Kelurahan Tenggulang Baru<br />
                      Kecamatan Babat Supat<br />
                      Kabupaten Musi Banyuasin<br />
                      Provinsi Sumatera Selatan<br />
                      Indonesia
                    </address>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-700">Tropis</div>
                    <div className="text-sm text-gray-600">Iklim Ideal</div>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-700">Subur</div>
                    <div className="text-sm text-gray-600">Tanah Volkanik</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-700">Merata</div>
                    <div className="text-sm text-gray-600">Curah Hujan</div>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-700">Strategis</div>
                    <div className="text-sm text-gray-600">Akses Transport</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-green-600 to-yellow-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Bergabung dengan Perjalanan Kami</h3>
            <p className="text-xl mb-8 opacity-90">
              Mari bersama-sama membangun industri kelapa sawit yang berkelanjutan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100">
                Hubungi Kami
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-700">
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/zaitun-logo.png"
                alt="ZAITUN Logo"
                className="h-8 w-auto mr-3"
              />
              <span className="text-xl font-bold">ZAITUN</span>
            </div>
            <p className="text-gray-400 mb-4">
              Perkebunan kelapa sawit profesional yang berkomitmen terhadap kualitas dan keberlanjutan.
            </p>
            <p className="text-gray-500 text-sm">
              &copy; 2024 ZAITUN. All rights reserved. | Perkebunan Kelapa Sawit Profesional
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}