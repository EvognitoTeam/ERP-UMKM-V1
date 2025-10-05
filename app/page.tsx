import Link from 'next/link';
// Import ikon yang kita butuhkan
import { 
  ArrowRightIcon, CheckIcon, BuildingStorefrontIcon, CurrencyDollarIcon, UserGroupIcon, 
  CubeIcon, ChartBarIcon, CpuChipIcon, PencilSquareIcon, CreditCardIcon, KeyIcon,
  ChatBubbleLeftRightIcon, DocumentTextIcon, ClipboardDocumentCheckIcon, ClockIcon
} from '@heroicons/react/24/outline';
import { Footer } from '@/app/components/Footer';
// import LanguageSwitcher from './components/LanguageSwitcher';
// import { setRequestLocale } from 'next-intl/server';

// Data untuk kartu fitur, mirip seperti di Odoo
const featureCards = [
  { name: 'CRM', icon: UserGroupIcon, color: 'bg-sky-500' },
  { name: 'Penjualan', icon: CurrencyDollarIcon, color: 'bg-teal-500' },
  { name: 'Inventaris', icon: CubeIcon, color: 'bg-indigo-500' },
  { name: 'Akuntansi', icon: ChartBarIcon, color: 'bg-slate-500' },
  { name: 'Proyek', icon: CpuChipIcon, color: 'bg-sky-600' },
  { name: 'Situs Web', icon: BuildingStorefrontIcon, color: 'bg-teal-600' },
];

function AppCard({ name, icon: Icon, colors, href }: { name: string; icon: React.ElementType; colors: string; href: string }) { // <-- Tambah 'href' di sini
  return (
    <Link href={href} className="group block"> {/* <-- Bungkus dengan Link */}
      <div className="
        flex flex-col items-center justify-center 
        p-4 rounded-lg 
        shadow-sm 
        bg-white dark:bg-gray-800/50 
        transition-all duration-300 ease-in-out
        group-hover:shadow-xl      {/* Ubah ke group-hover */}
        group-hover:-translate-y-2 {/* Ubah ke group-hover */}
      ">
        <div className={`flex h-24 w-24 items-center justify-center rounded-lg ${colors}`}>
          <Icon className="h-12 w-12" />
        </div>
        <p className="mt-4 font-semibold text-gray-800 dark:text-gray-200">{name}</p>
      </div>
    </Link>
  );
}

export default function OdooStyleLandingPage() {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="text-xl font-bold text-blue-600 dark:text-blue-500">ERP-UMKM</span>
            </a>
          </div>
          <div className="lg:flex lg:flex-1 lg:justify-end">
            <Link href="/dashboard" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
              Masuk Aplikasi <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden pt-14 pb-16 sm:pb-20 lg:pt-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                Satu Aplikasi untuk Semua Kebutuhan Bisnis Anda
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                Dari CRM hingga Inventaris, semua yang Anda butuhkan dalam satu platform modern dan terjangkau.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <a href="/dashboard" className="rounded-md bg-blue-600 px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500">
                  Mulai Sekarang - Gratis
                </a>
              </div>
            </div>
            <div className="mt-16 flow-root sm:mt-24">
              <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                 
              </div>
            </div>
          </div>
        </div>

        {/* App Grid Section - TIRUAN GAMBAR */}
        <div className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Satu Solusi, Banyak Aplikasi</h2>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                Pilih dan gunakan aplikasi yang Anda butuhkan. Semua terintegrasi dalam satu platform yang kuat.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-4 text-center sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {/* Baris 1 */}
              <AppCard name="Akuntansi" icon={ChartBarIcon} colors="bg-teal-50 text-teal-700 dark:bg-teal-900/50 dark:text-teal-400" href='#' />
              <AppCard name="Penjualan" icon={CurrencyDollarIcon} colors="bg-purple-50 text-purple-700 dark:bg-purple-900/50 dark:text-purple-400" href='#' />
              <AppCard name="Tanda Tangan" icon={PencilSquareIcon} colors="bg-sky-50 text-sky-700 dark:bg-sky-900/50 dark:text-sky-400" href='#' />
              <AppCard name="CRM" icon={UserGroupIcon} colors="bg-rose-50 text-rose-700 dark:bg-rose-900/50 dark:text-rose-400" href='#' />
              <AppCard name="Inventaris" icon={CubeIcon} colors="bg-amber-50 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400" href='#' />
              <AppCard name="Langganan" icon={CreditCardIcon} colors="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400" href='#' />

              {/* Baris 2 */}
              <AppCard name="Rental" icon={KeyIcon} colors="bg-cyan-50 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-400" href='#' />
              <AppCard name="POS" icon={BuildingStorefrontIcon} colors="bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-400" href='#' />
              <AppCard name="Diskusi" icon={ChatBubbleLeftRightIcon} colors="bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-900/50 dark:text-fuchsia-400" href='#' />
              <AppCard name="Dokumen" icon={DocumentTextIcon} colors="bg-lime-50 text-lime-700 dark:bg-lime-900/50 dark:text-lime-400" href='#' />
              <AppCard name="Proyek" icon={ClipboardDocumentCheckIcon} colors="bg-violet-50 text-violet-700 dark:bg-violet-900/50 dark:text-violet-400" href='#' />
              <AppCard name="Timesheet" icon={ClockIcon} colors="bg-pink-50 text-pink-700 dark:bg-pink-900/50 dark:text-pink-400" href='#' />
<p>*Other feature incoming</p>
              {/* Anda bisa melanjutkan menambahkan kartu lain di sini jika perlu */}
            </div>
          </div>
        </div>

        {/* Client Logos Section */}
        <div className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-center text-lg font-semibold leading-8 text-gray-900 dark:text-white">
              Dipercaya oleh ribuan UMKM di seluruh Indonesia
            </h2>
            <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
              <p className="col-span-2 max-w-xs object-contain lg:col-span-1 text-center text-2xl font-bold text-gray-400">LOGO 1</p>
              <p className="col-span-2 max-w-xs object-contain lg:col-span-1 text-center text-2xl font-bold text-gray-400">LOGO 2</p>
              <p className="col-span-2 max-w-xs object-contain lg:col-span-1 text-center text-2xl font-bold text-gray-400">LOGO 3</p>
              <p className="col-span-2 col-start-2 max-w-xs object-contain sm:col-start-auto lg:col-span-1 text-center text-2xl font-bold text-gray-400">LOGO 4</p>
              <p className="col-span-2 col-start-2 max-w-xs object-contain sm:col-start-auto lg:col-span-1 text-center text-2xl font-bold text-gray-400">LOGO 5</p>
            </div>
          </div>
        </div>

        {/* 'Unf*ck your company' Section */}
        <div className="bg-gray-50 dark:bg-gray-950 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Berhenti Pusing, Mulai Kembangkan Bisnis.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              Terlalu banyak aplikasi yang tidak saling terhubung? Biaya langganan yang mahal? Data yang berantakan? <br /> Kami punya solusinya.
            </p>
          </div>
        </div>

        {/* Features Grid Section - Disesuaikan dengan Gambar */}
        <div className="bg-white dark:bg-gray-950 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              {/* Judul disesuaikan dengan gambar */}
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Tingkatkan Produktivitas Anda
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                Semua aplikasi yang Anda butuhkan terintegrasi dengan sempurna.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              {/* Grid disesuaikan dengan gaya baru */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {featureCards.map((feature) => (
                  <div 
                    key={feature.name} 
                    className={`flex flex-col justify-between rounded-2xl ${feature.color} p-8 text-white shadow-lg transition-transform duration-300 hover:scale-105`}
                  >
                    <div>
                      <feature.icon className="h-10 w-10" aria-hidden="true" />
                      <h3 className="mt-6 text-xl font-bold">{feature.name}</h3>
                      <p className="mt-2 text-base opacity-80">
                        Deskripsi singkat tentang modul {feature.name}.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Benefits Section */}
        <div className="bg-gray-50 dark:bg-gray-950 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center">
              <div className="lg:pr-8">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Satu Platform, Tanpa Batas.</h2>
                <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                  Dengan ERP-UMKM, Anda mendapatkan keuntungan yang tidak didapatkan di tempat lain.
                </p>
                <ul className="mt-8 space-y-4 text-gray-600 dark:text-gray-300">
                  <li className="flex gap-x-3">
                    <CheckIcon className="mt-1 h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                    <span><strong className="font-semibold text-gray-900 dark:text-white">Terintegrasi.</strong> Semua data terhubung, tidak perlu input berulang.</span>
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="mt-1 h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                    <span><strong className="font-semibold text-gray-900 dark:text-white">Mudah Digunakan.</strong> Antarmuka yang bersih dan intuitif, tanpa perlu training rumit.</span>
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="mt-1 h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                    <span><strong className="font-semibold text-gray-900 dark:text-white">Terjangkau.</strong> Gratis untuk digunakan, tanpa biaya langganan bulanan.</span>
                  </li>
                </ul>
              </div>
               
            </div>
          </div>
        </div>

        {/* Final CTA Section */}
        <div className="relative isolate overflow-hidden py-24 text-center">
          <div className="mx-auto max-w-2xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Mulai Digitalisasi Bisnis Anda Hari Ini.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              Daftar sekarang dan rasakan kemudahan mengelola bisnis dengan ERP modern.
            </p>
            <a
              href="/dashboard"
              className="mt-10 inline-block rounded-md bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-blue-500"
            >
              Coba Gratis <ArrowRightIcon className="inline h-5 w-5" />
            </a>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}