import Image from "next/image";

// クラウドファンディング実績とご支援企業・団体
export function Supporters2026() {
  return (
    <div className="text-center">
      {/* Crowdfunding Results */}
      <div className="mb-16 p-8 bg-white/5 rounded-lg">
        <h3 className="text-lg font-medium mb-4">クラウドファンディング実績</h3>
        <div className="flex flex-col sm:flex-row justify-center gap-8 text-white/80">
          <p>ご支援総額　<span className="text-2xl font-medium text-white">946,500</span>円</p>
          <p>ご支援者数　<span className="text-2xl font-medium text-white">114</span>名（法人含む）</p>
        </div>
      </div>

      {/* Sponsors Container */}
      <div className="bg-white rounded-lg p-8 md:p-12">
        <h3 className="text-2xl font-medium text-black mb-8">ご支援を頂戴した企業・団体</h3>

        {/* Tier 1 - Largest */}
        <div className="mb-12">
          <a href="https://niibori.ac.jp/snm/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
            <Image
              src="/images/cloudfounding/shonami.png"
              alt="湘南ミュージックハイスクール"
              width={400}
              height={100}
              className="h-24 w-auto mx-auto object-contain"
            />
          </a>
        </div>

        {/* Tier 2 - Medium */}
        <div className="mb-12 flex flex-wrap justify-center items-center gap-8">
          <a href="https://socialartlab.org/" target="_blank" rel="noopener noreferrer" className="shrink-0 hover:opacity-80 transition-opacity">
            <Image
              src="/images/cloudfounding/sal.jpeg"
              alt="Social Art Lab"
              width={200}
              height={80}
              className="h-16 w-auto object-contain"
            />
          </a>
          <a href="https://www.colowide.co.jp/" target="_blank" rel="noopener noreferrer" className="shrink-0 hover:opacity-80 transition-opacity">
            <Image
              src="/images/cloudfounding/colowide.jpeg"
              alt="コロワイド"
              width={200}
              height={80}
              className="h-8 md:h-12 w-auto object-contain"
            />
          </a>
          <span className="text-xl font-bold text-black/80">共立興産株式会社</span>
        </div>

        {/* Tier 3 - Smallest */}
        <div className="space-y-6">
          <div className="flex flex-wrap justify-center items-center gap-8">
            <a href="https://kikuchi-taxi.co.jp/" target="_blank" rel="noopener noreferrer" className="shrink-0 hover:opacity-80 transition-opacity">
              <Image
                src="/images/cloudfounding/kikuchi.png"
                alt="菊池"
                width={100}
                height={50}
                className="h-20 md:h-16 w-auto object-contain"
              />
            </a>
            <a href="https://www.sekisuihouse.co.jp/" target="_blank" rel="noopener noreferrer" className="shrink-0 hover:opacity-80 transition-opacity">
              <Image
                src="/images/cloudfounding/sekisui.jpeg"
                alt="積水ハウス"
                width={100}
                height={50}
                className="h-20 md:h-16 w-auto object-contain"
              />
            </a>
            <a href="https://mc.medi-style.jp/" target="_blank" rel="noopener noreferrer" className="shrink-0 hover:opacity-80 transition-opacity">
              <Image
                src="/images/cloudfounding/medi-style.png"
                alt="医療法人メディスタイル"
                width={100}
                height={50}
                className="h-20 md:h-16 w-auto object-contain"
              />
            </a>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6">
            <a href="https://www.ikegami-clin.com/" target="_blank" rel="noopener noreferrer" className="text-base font-bold text-black/70 hover:text-black transition-colors">いけがみ眼科整形外科</a>
            <span className="text-base font-bold text-black/70">D&S</span>
            <Image
              src="/images/cloudfounding/sakuma.jpeg"
              alt="さくま公認会計士税理士事務所"
              width={100}
              height={50}
              className="h-20 md:h-16 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
