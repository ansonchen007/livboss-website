'use client';
// Auto-generated from content-zh.tsx by `npm run generate-zh-hk`. Do not edit directly.
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';

export default function ContentZH() {
  const tHealth = useTranslations('health');
  
  return (
    <>
        {/* 頭圖 */}
        <div className="relative w-full aspect-[16/9] mb-12 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/images/liver-anatomy-hero.jpg"
            alt="健康積極的人們在户外運動，象徵肝臟健康"
            fill
            unoptimized
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>

        {/* 引言 */}
        <div className="mb-12 p-6 bg-paper-bg rounded-lg border-l-4 border-primary">
          <p className="text-lg text-text-primary/90 leading-relaxed">
            肝臟每天默默處理營養、代謝毒素並參與消化，是維持身體運轉的關鍵器官之一。<br/>
            它不痛不叫、埋頭幹活，等到真的"罷工"時，往往已經傷得不輕。
          </p>
        </div>

        <div className="prose prose-lg max-w-none prose-headings:font-light prose-headings:text-deep-brown prose-p:text-text-primary/80 prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-deep-brown prose-strong:font-semibold">
          
          <p className="text-lg mb-6">
            這篇文章會用盡量好懂的方式，帶你認識：
          </p>

          <ul className="space-y-2 mb-8">
            <li>肝臟在身體裏的位置和重要性</li>
            <li>它每天都在做哪些關鍵工作</li>
            <li>為什麼很多肝病一開始幾乎沒感覺</li>
            <li>生活中有哪些習慣在悄悄"傷肝"</li>
            <li>想保護肝臟，你可以從今天立刻做到的幾件小事</li>
          </ul>

          {/* 第一部分 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              一、肝臟長在哪裏？有多重要？
            </h2>

            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝臟位於<strong>上腹部右側</strong>，緊貼在右側肋骨下面，像一塊"紅色大盾牌"蓋在胃、膽囊上方。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>它是人體最大的實質性內臟器官，成人肝臟重量大約<strong>1.2–1.5 公斤</strong>，差不多有一個橄欖球那麼大。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>所有從消化道吸收來的血液，幾乎都要先流經肝臟，再被分配到全身。</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>醫學資料統計，肝臟參與的生理功能超過<strong>500 項</strong>，是名副其實的"多面手"。</span>
              </li>
            </ul>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-6">
              <p className="text-lg italic text-text-primary/90">
                可以把肝臟想像成：<br/>
                <strong>中央處理器 + 化工廠 + 倉庫 + 過濾器</strong><br/>
                不運轉，就沒有穩定的能量供應和安全的內環境。
              </p>
            </div>
          </section>

          {/* 第二部分 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              二、肝臟每天在做的幾大核心工作
            </h2>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              1. 代謝中樞：管理糖、脂肪和蛋白質
            </h3>

            <h4 className="text-xl font-semibold text-deep-brown mb-3 mt-6">管理血糖：</h4>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>當你吃飽時，肝臟把多餘的葡萄糖變成糖原儲存；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>當你空腹或運動時，再把糖原分解成葡萄糖，維持血糖穩定；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>還能通過"糖異生"，把乳酸、甘油和部分氨基酸重新變成葡萄糖。</span>
              </li>
            </ul>

            <h4 className="text-xl font-semibold text-deep-brown mb-3 mt-6">處理脂肪：</h4>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>合成和分解膽固醇、甘油三酯；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>參與脂蛋白的生成，影響血脂水平和動脈硬化風險。</span>
              </li>
            </ul>

            <h4 className="text-xl font-semibold text-deep-brown mb-3 mt-6">代謝蛋白質：</h4>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>合成多種血漿蛋白，如白蛋白、凝血因子等；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>分解多餘氨基酸，並把有毒的氨轉化成尿素，隨尿液排出。</span>
              </li>
            </ul>

            <div className="bg-champagne-gold/10 p-6 rounded-lg my-6">
              <p className="text-text-primary/90">
                如果把身體比作一家公司，肝臟就是<strong>財務 + 生產 + 倉儲一肩挑的總控室</strong>。
              </p>
            </div>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              2. 解毒 & 過濾：把"髒東西"先過一遍
            </h3>

            <ul className="space-y-3 mb-4">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝臟像一座大型"過濾站"，24 小時過濾來自腸道和全身的大量血液；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>負責代謝酒精、藥物、激素、環境化學物質等，讓它們變成更容易排出的形態；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>幫助清除細菌碎片和某些代謝廢物，保持內環境相對穩定。</span>
              </li>
            </ul>

            <p className="mb-4">這也是為什麼：</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>大量飲酒會"大幅增加肝臟負擔"；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>有些藥物需要"避免與酒精同用"，也不能超量或長期亂吃。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              3. 生產膽汁：幫助消化油脂
            </h3>

            <ul className="space-y-3 mb-4">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝臟每天會產生約<strong>800–1000 毫升膽汁</strong>，通過膽管送往膽囊和小腸；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>膽汁就像"天然洗潔精"，用來乳化和吸收脂肪、脂溶性維生素（A/D/E/K）；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>同時也幫助排出一部分膽固醇和代謝廢物。</span>
              </li>
            </ul>

            <p className="mb-3">膽汁長期排出不暢，就可能出現：</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>皮膚和眼白髮黃（黃疸）；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>尿色變深、糞便顏色變淺；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>皮膚瘙癢等症狀。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              4. 儲備倉庫 & 免疫哨兵
            </h3>

            <h4 className="text-xl font-semibold text-deep-brown mb-3 mt-6">儲備營養：</h4>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>儲存糖原，作為備用能量庫；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>儲存部分維生素（尤其是脂溶性維生素）和礦物質（如鐵、銅等）。</span>
              </li>
            </ul>

            <h4 className="text-xl font-semibold text-deep-brown mb-3 mt-6">免疫與凝血：</h4>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝臟內的免疫細胞可以清除進入門靜脈系統的細菌和異物；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>合成多種凝血因子，參與血液凝固過程。</span>
              </li>
            </ul>

            <p className="mb-3">肝功能明顯受損時，可能會出現：</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>容易淤青、牙齦出血、鼻出血增多；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>輕微撞擊就出大片青塊；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>傷口久不止血等。</span>
              </li>
            </ul>
          </section>

          {/* 第三部分 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              三、肝病到底多常見？
            </h2>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              全球肝病負擔
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>WHO 數據顯示，全球每年約有<strong>200 萬人死於肝臟相關疾病</strong>（包括肝硬化、肝癌、肝炎等）；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝癌在許多國家高發，是<strong>全球癌症死亡原因的第三位</strong>。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              病毒性肝炎
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>全世界約有<strong>3.5 億人感染慢性乙肝或丙肝病毒</strong>，長期攜帶容易發展成肝硬化或肝癌；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>在中國，乙肝病毒攜帶者數量龐大，雖然不是所有人都會發病，但需要定期監測。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              非酒精性脂肪肝（NAFLD）
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>近年增長迅速，與肥胖、糖尿病、代謝綜合徵關係密切；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>即使<strong>不喝酒的人，也可能因為飲食、久坐、體重超標而出現脂肪肝</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>部分脂肪肝會進展為肝炎（NASH）、肝纖維化，甚至肝硬化。</span>
              </li>
            </ul>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg my-6">
              <p className="text-lg text-text-primary/90">
                <strong>肝病離我們並不遠！</strong><br/>
                從脂肪肝到肝炎，從病毒感染到酒精、藥物傷害，各種原因都可能給肝臟"添堵"。
              </p>
            </div>
          </section>

          {/* 第四部分 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              四、為什麼説肝臟是"沉默的發動機"？
            </h2>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              1. 肝臟裏沒有疼痛神經
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝實質內部沒有痛覺神經，早期損傷<strong>不像胃痛、牙痛那樣立刻"示警"</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>只有當肝臟表面的包膜被拉扯或周圍組織受壓時，才可能出現右上腹隱痛或脹痛；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>此時往往<strong>肝病已經發展到一定程度</strong>（比如肝臟腫大、腫瘤或嚴重炎症）。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              2. 超強的代償能力
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝臟的儲備功能極強，即便有一部分細胞受損，<strong>剩下的健康細胞依然能勉力維持工作</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>所以很多人在體檢時才發現"轉氨酶升高"或"脂肪肝"，平時卻完全沒察覺；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>等到出現明顯症狀（乏力、噁心、腹脹、黃疸等），<strong>肝功能可能已受損 60–70% 甚至更多</strong>。</span>
              </li>
            </ul>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-6">
              <p className="text-lg italic text-text-primary/90">
                正因為肝臟太能"扛"，很多人平時完全沒意識到它在慢慢"生病"，<br/>
                等到真正"罷工"時，已經錯過了最佳干預窗口。<br/>
                <strong>定期體檢非常重要！</strong>
              </p>
            </div>
          </section>

          {/* 第五部分 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              五、生活中常見的"傷肝習慣"
            </h2>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              1. 過量飲酒
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝臟需要分解 90% 以上的酒精；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>長期、大量飲酒會導致<strong>酒精性脂肪肝 → 酒精性肝炎 → 肝纖維化/肝硬化</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>即便是適量飲酒，也會給肝臟增加負擔，<strong>能不喝最好</strong>。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              2. 高熱量、高脂肪飲食
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>經常吃油炸食品、甜食、高糖飲料，容易導致<strong>血脂和血糖異常</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>過多的脂肪在肝臟堆積，形成脂肪肝，進一步發展可引起肝炎或纖維化；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肥胖和代謝綜合徵也是肝病的重要推手。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              3. 缺乏運動、久坐
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>久坐少動導致<strong>熱量消耗減少</strong>，更容易積累內臟脂肪；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>運動不足也會影響血糖和血脂調控，加重肝臟代謝負擔。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              4. 亂用藥物和保健品
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>肝臟負責代謝幾乎所有藥物，<strong>不規範用藥</strong>（超量、混用、長期亂用）會引起藥物性肝損傷；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>某些成分不明的保健品或偏方，也可能含有對肝臟有害的物質；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>遵醫囑用藥、不迷信"神藥"</strong>，是保護肝臟的基本原則。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              5. 忽視肝炎篩查和疫苗
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>乙肝和丙肝病毒都可通過血液、母嬰等途徑傳播；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>如未接種乙肝疫苗、或有高危接觸史（如紋身、共用注射器、輸血史等），應儘早篩查；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>慢性感染若不管不問，可能在 10–20 年後發展成嚴重肝病。</span>
              </li>
            </ul>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg my-6">
              <p className="text-lg text-text-primary/90">
                <strong>重點提醒：</strong><br/>
                熬夜、壓力大等雖然會影響整體代謝和免疫，但<strong>"直接傷肝"的最主要因素</strong>還是：<br/>
                <strong>酒精、不良飲食、肥胖、病毒感染、藥物濫用</strong>。
              </p>
            </div>
          </section>

          {/* 第六部分 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              六、想保護肝臟，可以從這幾件事做起
            </h2>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              1. 飲食：選擇天然、均衡、少油少糖
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>多吃<strong>新鮮蔬菜、水果、全穀物</strong>，補充膳食纖維；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>選擇<strong>優質蛋白質</strong>來源（魚、豆類、瘦肉），少吃紅肉和加工肉；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>控制油炸、煎炒、高糖飲料和甜點攝入，避免脂肪堆積；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>一些研究發現</strong>，西蘭花芽提取物（如蘿蔔硫素）可能輔助肝臟解毒酶的活化，但<strong>不能替代健康飲食和醫療</strong>，僅可作為額外營養補充。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              2. 運動：堅持規律有氧運動
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>每週至少<strong>150 分鐘中等強度運動</strong>（如快走、慢跑、游泳、騎行）；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>運動可以幫助<strong>減少內臟脂肪、改善胰島素敏感性</strong>，降低脂肪肝風險；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>對於已有脂肪肝的人，合理運動 + 飲食控制可顯著改善肝臟脂肪含量。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              3. 戒酒或嚴格限酒
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>已經有肝病（或高危因素）的人，<strong>最好完全戒酒</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>即使健康人，飲酒也應<strong>非常有節制</strong>——世界衞生組織提醒，酒精攝入<strong>沒有絕對安全線</strong>。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              4. 謹慎用藥、不濫用補品
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>只在必要時使用藥物，<strong>嚴格遵醫囑的劑量和療程</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>不要自行疊加多種藥物或保健品，以免增加肝臟負擔；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>長期服藥的慢性病患者，建議<strong>定期監測肝功能</strong>。</span>
              </li>
            </ul>

            <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
              5. 接種疫苗、定期體檢
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>沒有免疫力的人應儘早接種<strong>乙肝疫苗</strong>（尤其是新生兒、高危人羣）；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>定期體檢，篩查<strong>肝功能、乙肝五項、腹部 B 超</strong>等，早發現早治療；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>若有慢性肝炎或肝硬化病史，應遵醫囑進行<strong>定期監測和抗病毒治療</strong>。</span>
              </li>
            </ul>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-6">
              <p className="text-lg italic text-text-primary/90">
                肝臟健康不是靠"一時猛補"，而是靠<strong>長期的生活方式調整</strong>：<br/>
                飲食均衡、規律運動、避免有害物質、定期檢查。<br/>
                <strong>這些看似平凡的小事，才是真正的"護肝良方"。</strong>
              </p>
            </div>
          </section>

          {/* 第七部分 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              七、這些情況要儘快就醫
            </h2>

            <p className="mb-4">雖然肝臟早期損傷常無症狀，但如果出現以下表現，建議及時就診：</p>

            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>皮膚或眼白髮黃（黃疸）</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>尿色深如濃茶、糞便顏色變淺</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>持續性乏力、食慾不振、噁心嘔吐</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>腹部脹痛、右上腹不適</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>不明原因的體重下降</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>容易出血或淤青、牙齦出血增多</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>腹水（腹部脹大）、下肢水腫</strong>；</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span>
                <span><strong>皮膚瘙癢、蜘蛛痣、肝掌等體徵</strong>。</span>
              </li>
            </ul>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg my-6">
              <p className="text-lg text-text-primary/90">
                <strong>重要提醒：</strong><br/>
                一旦出現黃疸、腹水、意識改變（肝性腦病）等<strong>肝功能嚴重受損信號</strong>，<br/>
                應<strong>立即前往醫院急診</strong>，不要拖延！
              </p>
            </div>
          </section>

          {/* 第八部分 - 總結 */}
          <section className="mb-12">
            <h2 className="text-3xl font-light text-deep-brown mb-6 mt-12 border-b border-champagne-gold/30 pb-3">
              八、小結：好好對待你的"肝工夥伴"
            </h2>

            <p className="text-lg mb-6">
              肝臟每天默默過濾血液、代謝營養、解毒轉化、儲備能量，是真正的"沉默發動機"。<br/>
              可正因為它<strong>太能扛、太沉默</strong>，我們往往忽略了對它的呵護。
            </p>

            <div className="bg-champagne-gold/10 p-8 rounded-lg my-8">
              <p className="text-xl font-semibold text-deep-brown mb-4">從今天起，試着做好這幾件小事：</p>
              <ol className="space-y-3 list-decimal list-inside">
                <li className="text-lg"><strong>飲食均衡、少油少糖</strong>，多吃蔬菜水果和全穀物；</li>
                <li className="text-lg"><strong>保持規律運動</strong>，每週至少 150 分鐘中等強度活動；</li>
                <li className="text-lg"><strong>戒酒或嚴格限酒</strong>，不給肝臟額外負擔；</li>
                <li className="text-lg"><strong>謹慎用藥、不濫補</strong>，遵醫囑服藥並定期監測肝功能；</li>
                <li className="text-lg"><strong>定期體檢、接種疫苗</strong>，早發現、早干預，防患於未然。</li>
              </ol>
            </div>

            <p className="text-lg mb-6">
              肝臟健康不是一朝一夕的事，而是<strong>日常生活方式積累的結果</strong>。<br/>
              善待它，就是善待你自己的長期健康和生活質量。
            </p>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-8">
              <p className="text-lg italic text-text-primary/90">
                記住：<strong>預防永遠勝過治療</strong>！<br/>
                即使現在肝功能正常，也別掉以輕心。<br/>
                <strong>好好吃飯、好好運動、定期檢查</strong>，就是給肝臟最好的禮物。
              </p>
            </div>
          </section>

          {/* 延伸閲讀 */}
          <section className="mt-16 pt-8 border-t border-champagne-gold/30">
            <h2 className="text-2xl font-light text-deep-brown mb-6">
              延伸閲讀與參考資料
            </h2>
            <ul className="space-y-2 text-text-primary/80">
              <li>
                <Link href="https://www.who.int/news-room/fact-sheets/detail/hepatitis-b" target="_blank" className="text-primary hover:underline">
                  WHO – Hepatitis B Fact Sheet
                </Link>
              </li>
              <li>
                <Link href="https://www.cdc.gov/hepatitis/index.htm" target="_blank" className="text-primary hover:underline">
                  CDC – Viral Hepatitis
                </Link>
              </li>
              <li>
                <Link href="https://www.hopkinsmedicine.org/health/conditions-and-diseases/liver-anatomy-and-functions" target="_blank" className="text-primary hover:underline">
                  Johns Hopkins Medicine – Liver: Anatomy and Functions
                </Link>
              </li>
              <li>
                <Link href="https://my.clevelandclinic.org/health/body/21481-liver" target="_blank" className="text-primary hover:underline">
                  Cleveland Clinic – Liver
                </Link>
              </li>
              <li>
                <Link href="https://www.mayoclinic.org/diseases-conditions/nonalcoholic-fatty-liver-disease/symptoms-causes/syc-20354567" target="_blank" className="text-primary hover:underline">
                  Mayo Clinic – Nonalcoholic Fatty Liver Disease
                </Link>
              </li>
            </ul>
          </section>
        </div>
    </>
  );
}
