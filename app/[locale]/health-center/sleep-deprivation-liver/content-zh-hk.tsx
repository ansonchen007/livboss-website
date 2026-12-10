'use client';
// Auto-generated from content-zh.tsx by `npm run generate-zh-hk`. Do not edit directly.

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function ContentZH() {
  const tHealth = useTranslations('health');

  return (
    <>
      {/* 頭圖 */}
      <div className="relative w-full aspect-[16/9] mb-12 rounded-2xl overflow-hidden shadow-2xl">
        <Image
          src="/images/sleep-liver-hero.jpg"
          alt="睡眠與肝臟健康"
          fill
          unoptimized
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
        />
      </div>

      {/* 標題 */}
      <h1 className="text-4xl md:text-5xl font-light text-deep-brown mb-8">
        長期睡眠不足，會給肝臟帶來哪些壓力？
      </h1>

      {/* 引言 */}
      <div className="mb-12 p-6 bg-paper-bg rounded-lg border-l-4 border-primary">
        <p className="text-lg text-text-primary/90 leading-relaxed mb-4">
          偶爾熬夜、加班追劇，幾乎人人都有過。<br/>
          真正讓肝臟"吃不消"的，往往不是一兩次晚睡，而是<strong>長期睡眠不足、作息節律被打亂</strong>。
        </p>
        <p className="text-lg text-text-primary/90 leading-relaxed">
          越來越多研究發現：睡得少、睡不好的人，更容易出現脂肪肝和代謝紊亂；倒班、長期夜班人羣，肝酶異常發生率更高；睡眠時間少於7小時，與肥胖、糖尿病等多種肝病危險因素有關。
        </p>
      </div>

      <div className="prose prose-lg max-w-none prose-headings:font-light prose-headings:text-deep-brown prose-p:text-text-primary/80 prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-deep-brown prose-strong:font-semibold">

        {/* 第一部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            一、先搞清楚：睡眠和肝臟之間，本來是什麼關係？
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            1. 肝臟也是"看時間辦事"的器官
          </h3>

          <p className="mb-4">人體有一套大致24小時的<strong>晝夜節律系統</strong>：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>大腦的"主時鐘"負責區分白天夜晚；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>各個器官（包括肝臟）還有自己的"外周時鐘"，會根據作息、飲食、光線等信號調整節奏。</span>
            </li>
          </ul>

          <p className="mb-3">對肝臟來説，節律大致意味着：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>白天更多處理<strong>進食帶來的能量和營養</strong>；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>夜間進入相對"修復和整理模式"，完成抗氧化、防禦、細胞修復等工作；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>很多與脂肪、糖代謝相關的基因，在24小時裏有明顯"高峯—低谷"變化。</span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            2. 睡眠不足，就是在"打亂時間表"
          </h3>

          <p className="mb-4">當你經常熬夜、睡眠不足或晝夜顛倒時：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>大腦的主時鐘和肝臟的外周時鐘會<strong>不同步</strong>；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>肝臟一邊接收"現在該休息"的信號，一邊又被飲食、光線、壓力逼着"繼續加班"；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>時間一長，就會出現代謝紊亂、脂肪堆積、炎症反應等問題。</span>
            </li>
          </ul>

          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-6">
            <p className="text-lg italic text-text-primary/90">
              簡單理解：<br/>
              肝臟本來按"白天干活、晚上修復"的節奏工作，<br/>
              你長期熬夜、睡少了，它就變成"白天黑夜都在上班，還沒有休息時間"。
            </p>
          </div>
        </section>

        {/* 第二部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            二、證據一：睡眠不足與脂肪肝 / MASLD 風險升高
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            1. 短睡眠與脂肪肝：大型研究怎麼看？
          </h3>

          <p className="mb-4">多項觀察性研究和薈萃分析發現：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>睡眠時間明顯不足的人，更容易出現 NAFLD / MASLD</strong>；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>一項納入多篇研究的系統分析顯示：<strong>睡得太少的人羣，脂肪肝發生風險顯著增加</strong>；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>還有研究發現，如果一個人原本睡得還可以，<strong>後來逐漸縮短睡眠或睡得越來越差，未來幾年發生新發脂肪肝的風險明顯升高</strong>。</span>
            </li>
          </ul>

          <div className="bg-champagne-gold/10 p-6 rounded-lg my-6">
            <p className="text-text-primary/90">
              也有少數研究提示不同性別人羣中，"短睡眠"的風險模式略有差異，但總體來看：<br/>
              <strong>絕大部分證據指向：長期睡不夠，會讓脂肪肝和代謝問題更容易找上門。</strong>
            </p>
          </div>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            2. 不只是"睡多久"，睡得好不好也很關鍵
          </h3>

          <p className="mb-4">近期一篇基於全國人羣調查的研究指出：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>不僅是睡眠時長，<strong>入睡困難、頻繁醒來、打鼾等多個睡眠維度共同惡化時，脂肪肝 / MASLD 風險會顯著增加</strong>。</span>
            </li>
          </ul>

          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-6">
            <p className="text-lg italic text-text-primary/90">
              換句話説：<br/>
              <strong>"睡夠但睡不好"</strong>對肝臟和代謝的影響，可能和"睡得少"一樣需要重視。
            </p>
          </div>
        </section>

        {/* 第三部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            三、證據二：睡眠不足與肝酶 / 代謝指標異常
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            1. 短睡眠與肝酶升高
          </h3>

          <p className="mb-4">多項研究發現，<strong>長期睡眠時間偏短的人，ALT、AST、γ-GTP等肝酶異常更常見</strong>：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>韓國一項橫斷面研究發現，<strong>睡眠時間過短的人，異常肝酶的比例更高</strong>，研究者認為睡眠不足可能通過代謝紊亂增加脂肪肝風險。</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>也有研究顯示，<strong>長期睡不夠+其他不良生活方式（久坐、飲酒、肥胖）疊加時，γ-GTP升高的風險更明顯。</strong></span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            2. 睡眠與體重、血糖、胰島素抵抗
          </h3>

          <p className="mb-4">美國睡眠醫學學會聯合專家共識指出：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>成年人長期睡眠少於7小時，與肥胖、2型糖尿病、高血壓、心血管疾病等多種不良結局相關。</strong></span>
            </li>
          </ul>

          <p className="mb-4">而這些問題，本身就是脂肪肝 / MASLD 的核心危險因素：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>睡眠不足 → 激素失衡（如皮質醇升高）、食慾調節紊亂 → 更容易想吃高糖高脂食物；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>睡眠不足 → 胰島素敏感性下降 → 更容易出現高血糖、胰島素抵抗；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>胰島素抵抗 + 高能量飲食 → 肝臟脂肪堆積、炎症反應上升。</span>
            </li>
          </ul>

          <div className="bg-champagne-gold/10 p-6 rounded-lg my-6">
            <p className="text-text-primary/90">
              所以從間接路徑上看：<br/>
              <strong>睡眠不足 → 體重、血糖、血脂失控 → 脂肪肝和肝臟代謝壓力明顯增加。</strong>
            </p>
          </div>
        </section>

        {/* 第四部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            四、證據三：倒班 / 夜班人羣，對肝臟的特殊挑戰
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            1. 夜班和肝酶、血脂
          </h3>

          <p className="mb-4">不少研究把目光投向了長期倒班、夜班的護士、工人等人羣：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>輪班工作者肝酶異常的風險略高，提示節律紊亂可能參與其中；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>長時間日夜輪班與<strong>肝功能和血脂異常</strong>相關；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>系統綜述指出：<strong>輪班工作會打亂生物鐘，增加MASLD及其進展為更嚴重肝病的風險。</strong></span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            2. 生物鐘紊亂本身就會"催肥肝"
          </h3>

          <p className="mb-4">關於肝臟的晝夜節律研究表明：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>肝細胞內的"時鐘基因"會調節脂質合成、脂肪酸氧化和膽固醇代謝；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>當生物鐘被打亂（如長期夜班、時差頻繁、熬夜嚴重），<strong>肝臟更容易出現脂質堆積和炎症反應</strong>。</span>
            </li>
          </ul>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg my-6">
            <p className="text-lg text-text-primary/90">
              因此，對於需要輪班的職業人羣來説，<br/>
              <strong>如何在不可避免的夜班條件下，儘量減輕節律紊亂對肝臟的衝擊</strong>，是非常現實的問題。
            </p>
          </div>
        </section>

        {/* 第五部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            五、從機制上看：睡眠不足是怎麼"為難"肝臟的？
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            1. 激素與神經系統的"拉高油門"
          </h3>

          <p className="mb-4">長期睡眠不足會導致：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>皮質醇水平升高</strong>，交感神經長期偏興奮；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>食慾激素（瘦素、胃飢餓素）失衡，更容易感到餓、偏好高熱量食物；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>胰島素敏感性下降，血糖控制變差。</span>
            </li>
          </ul>

          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-6">
            <p className="text-lg italic text-text-primary/90">
              這些變化會讓肝臟不得不處理更多脂肪和糖，長期看就像是：<br/>
              <strong>"油門一直踩着，剎車卻失靈了。"</strong>
            </p>
          </div>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            2. 肝臟夜間修復時間被壓縮
          </h3>

          <p className="mb-4">夜間是肝臟完成很多"修復工作"的重要時段：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>抗氧化防禦系統的活動增強，清理白天積累的自由基和代謝廢物；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>部分DNA修復、細胞更新在夜間更活躍；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>免疫系統也會在這個時段進行"維護"。</span>
            </li>
          </ul>

          <p className="mb-6">
            如果你長期很晚才睡、睡眠時長明顯不足，<br/>
            肝臟可用於"修復"的時間被擠佔，<strong>累積損傷更難被及時修補</strong>。
          </p>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            3. 肝臟和生物鐘的"雙向影響"
          </h3>

          <p className="mb-4">最新的研究甚至認為：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>不僅是睡眠和節律會影響肝臟，<strong>肝病本身也會反過來擾亂睡眠</strong>，形成"惡性循環"。</span>
            </li>
          </ul>

          <p className="mb-4">比如：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>有些脂肪肝或肝硬化患者會主訴<strong>夜間睡不好、白天特別困</strong>；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>這既可能來自代謝、炎症因素，也可能與合併睡眠呼吸暫停、抑鬱焦慮等有關。</span>
            </li>
          </ul>
        </section>

        {/* 第六部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            六、什麼算"長期睡眠不足"？需要睡多久才算夠？
          </h2>

          <p className="mb-4">權威睡眠學會給出的大致標準是：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>健康成年人：每晚應保證 ≥ 7 小時睡眠</strong>，不少指南建議7–9小時為宜；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>長期少於7小時，尤其是<strong>經常 ≤ 6 小時</strong>，與多種代謝和心血管風險增加相關。</span>
            </li>
          </ul>

          <p className="mb-4">當然，每個人對睡眠時長的需求有個體差異，但如果滿足以下至少一項，就可以認為<strong>需要警惕睡眠不足</strong>：</p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>工作日大多隻睡5–6小時甚至更少；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>即便週末補覺，仍然長期感覺疲勞、注意力下降；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>體重、血壓、血糖、腰圍在近幾年明顯上升；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>體檢出現脂肪肝或肝酶輕度異常，同時長期睡不夠。</span>
            </li>
          </ul>
        </section>

        {/* 第七部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            七、從今天開始，可以做哪些改善？
          </h2>

          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-6">
            <p className="text-lg italic text-text-primary/90">
              目標不是"一夜之間變成完美作息"，<br/>
              而是在現實生活約束下，<strong>儘量把睡眠和肝臟的關係往好的方向推一推</strong>。
            </p>
          </div>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            1. 為肝臟"修復檔期"留夠時間
          </h3>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>儘量在<strong>固定時間上牀和起牀</strong>，哪怕一開始只是比現在早30分鐘；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>逐步把睡眠時長拉到<strong>7小時以上</strong>，而不是靠週末一次性"報復性補覺"；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>晚飯儘量提前，避免睡前大吃大喝或大量飲酒，以免肝臟和消化系統深夜加班。</span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            2. 打造更容易入睡的環境
          </h3>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>睡前1小時儘量減少電子屏幕使用，降低藍光刺激；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>保持卧室安靜、遮光、略偏涼；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>不要把牀變成"辦公區"和"刷手機戰場"，儘量只用於睡覺和親密活動。</span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            3. 管理體重和代謝，幫助睡眠和肝臟"雙向獲益"
          </h3>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>規律運動可以同時<strong>改善睡眠質量、體重控制和胰島素敏感性</strong>；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>控制含糖飲料、精製碳水化合物和高脂肪飲食，有助於減輕肝臟負擔，也有利於夜間睡得更安穩；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>避免靠大量酒精"助眠"，長期看只會讓肝臟和睡眠質量一起變差。</span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            4. 夜班 / 倒班人羣的"損害控制"
          </h3>

          <p className="mb-4">如果你的工作無法避免夜班，可以嘗試：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span><strong>固定輪班節奏</strong>，儘量避免頻繁在不同班次之間來回切換；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>夜班結束後確保有一段相對固定、安靜的睡眠時間，用遮光窗簾、耳塞等儘量模擬"夜間環境"；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>非夜班日也儘量保持接近的作息時間，減少"晝夜來回翻轉"；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>更加重視體重管理、血壓和血糖監測，定期體檢關注肝功能和肝臟影像檢查。</span>
            </li>
          </ul>
        </section>

        {/* 第八部分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            八、什麼時候需要尋求專業幫助？
          </h2>

          <p className="mb-4">如果你有以下情況之一，建議考慮就醫或諮詢專業人士：</p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>持續3個月以上<strong>入睡困難、早醒、多夢、睡醒仍然非常疲勞</strong>；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>白天睏倦嚴重，影響工作和駕駛安全；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>同時伴有打鼾、呼吸暫停、夜間憋醒等情況（可能與睡眠呼吸暫停相關）；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>既往或近期體檢提示肝酶升高、脂肪肝 / MASLD，且長期睡眠時間不足或睡眠質量明顯不好。</span>
            </li>
          </ul>

          <div className="bg-champagne-gold/10 p-6 rounded-lg my-6">
            <p className="text-text-primary/90">
              在就診時，可以主動把自己的<strong>睡眠模式、工作班次、飲食和體重變化</strong>告訴醫生，<br/>
              這樣有助於醫生綜合評估：肝臟問題在多大程度上與睡眠和生活方式相關。
            </p>
          </div>
        </section>

        {/* 第九部分 - 結語 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
            九、結語：給肝臟一點"夜間喘息"的空間
          </h2>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>肝臟是<strong>高度依賴節律</strong>的器官，白天處理代謝，夜間完成修復；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>長期睡眠不足、作息混亂，會讓肝臟失去修復窗口，增加代謝負擔，與脂肪肝 / MASLD 和肝酶異常等問題相關；</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span>好消息是：<strong>睡眠是可以通過行為習慣慢慢調整的</strong>，哪怕只是比昨天多睡半小時、少熬一次夜，都是在向肝臟釋放一個"我開始照顧你了"的信號。</span>
            </li>
          </ul>

          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-8">
            <p className="text-lg italic text-text-primary/90">
              你不需要一夜之間完美，只需要從今天開始，<br/>
              給自己和肝臟，多預留一點高質量的睡眠時間。
            </p>
          </div>
        </section>

        {/* 重要提示 */}
        <section className="mt-16 pt-8 border-t border-champagne-gold/30">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
            <h3 className="text-xl font-semibold text-deep-brown mb-3">重要提示</h3>
            <p className="text-text-primary/90">
              本文內容僅用於健康科普，不能替代醫生的診斷和治療建議。<br/>
              如果你已被診斷為肝病、睡眠障礙，或正在服用長期藥物，請在調整作息、使用任何保健品或藥物前，先諮詢專業醫生或合格的醫療服務提供者。
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
