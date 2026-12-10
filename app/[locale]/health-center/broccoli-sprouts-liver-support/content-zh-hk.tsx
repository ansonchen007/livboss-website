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
            src="/images/broccoli-science-hero.jpg"
            alt="科學家在實驗室研究西蘭花芽與肝臟健康"
            fill
            unoptimized
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>

        {/* 第1節：為什麼大家開始關注西蘭花芽？ */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 border-b border-champagne-gold/30 pb-3">
            1. 為什麼大家開始關注西蘭花芽？
          </h2>
          
          <p className="text-text-primary/80 leading-relaxed mb-4">
            近年來，在歐美和日本的營養補充領域，"西蘭花芽"（Broccoli Sprouts）逐漸成為熱門話題。與常見的成熟西蘭花相比，這些剛萌發幾天的嫩芽，雖然個頭小，但所含的某些植物化學成分卻可能高出數倍到數十倍。
          </p>

          <p className="text-text-primary/80 leading-relaxed mb-4">
            之所以引起關注，是因為多項研究發現，西蘭花芽中的一種前體物質——<strong className="text-deep-brown">葡萄糖蘿蔔硫苷（Glucoraphanin）</strong>，在人體內可轉化為活性更強的<strong className="text-deep-brown">蘿蔔硫素（Sulforaphane）</strong>。而後者在動物和人體研究中，展現出支持肝臟解毒通路、調節抗氧化反應等作用。
          </p>

          <div className="bg-paper-bg border-l-4 border-primary p-6 rounded-r-lg my-6">
            <p className="text-text-primary/90 italic">
              <strong>關鍵點：</strong>西蘭花芽不是一種藥物，也不能替代任何醫療診斷或治療。它只是一種食材或營養補充劑原料，其健康作用仍在不斷研究中。
            </p>
          </div>
        </section>

        {/* 第2節：西蘭花 vs 西蘭花芽 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 border-b border-champagne-gold/30 pb-3">
            2. 西蘭花 vs 西蘭花芽：小小嫩芽，成分更"濃縮"
          </h2>

          <p className="text-text-primary/80 leading-relaxed mb-4">
            我們平時吃的成熟西蘭花（Broccoli）已經是公認的健康蔬菜，富含膳食纖維、維生素C、葉酸等。但<strong className="text-deep-brown">西蘭花芽</strong>（發芽後3-5天的幼苗）在某些活性成分的濃度上，表現更加突出：
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span className="text-text-primary/80">
                <strong>葡萄糖蘿蔔硫苷含量</strong>：研究顯示，3天齡的西蘭花芽中，該成分可達成熟西蘭花的10-100倍（取決於品種和培育條件）
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span className="text-text-primary/80">
                <strong>更易產生蘿蔔硫素</strong>：嫩芽中含有較多的<em>黑芥子酶（Myrosinase）</em>，這種酶能促進葡萄糖蘿蔔硫苷轉化為蘿蔔硫素
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span className="text-text-primary/80">
                <strong>用量更小、攝入更方便</strong>：正因濃度高，少量芽菜可能就提供較多活性成分，這也是為何市面上出現"西蘭花芽提取物"膠囊或粉劑
              </span>
            </li>
          </ul>

          <div className="bg-champagne-gold/10 p-6 rounded-lg my-6">
            <p className="text-text-primary/90 text-sm">
              <strong>注意：</strong>雖然西蘭花芽在某些成分上佔優，但並不意味着成熟西蘭花"沒用"。成熟西蘭花有更多纖維、更豐富的口感和烹飪適應性。兩者可以根據個人需求搭配食用或補充。
            </p>
          </div>
        </section>

        {/* 第3節：關鍵成分 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 border-b border-champagne-gold/30 pb-3">
            3. 關鍵成分：葡萄糖蘿蔔硫苷 & Sulforaphane
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-6">
            3.1 什麼是葡萄糖蘿蔔硫苷（Glucoraphanin）？
          </h3>
          <p className="text-text-primary/80 leading-relaxed mb-4">
            葡萄糖蘿蔔硫苷是一種屬於<strong>芥子油苷（Glucosinolates）</strong>家族的植物化學物質，在十字花科蔬菜（如西蘭花、捲心菜、羽衣甘藍等）中普遍存在。它本身相對穩定，進入人體後，需要經過酶促反應才能發揮更強的生物活性。
          </p>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            3.2 蘿蔔硫素（Sulforaphane）的產生與作用機制
          </h3>
          <p className="text-text-primary/80 leading-relaxed mb-4">
            當我們咀嚼或切碎西蘭花芽時，植物細胞破裂，釋放出的<strong className="text-deep-brown">黑芥子酶（Myrosinase）</strong>會與葡萄糖蘿蔔硫苷發生反應，生成<strong className="text-deep-brown">蘿蔔硫素（Sulforaphane）</strong>。
          </p>

          <div className="bg-primary/5 p-6 rounded-lg my-6 border border-primary/20">
            <h4 className="text-lg font-medium text-deep-brown mb-3">轉化過程示意：</h4>
            <div className="text-center text-text-primary/80 space-y-2">
              <p><strong>葡萄糖蘿蔔硫苷（儲存狀態）</strong></p>
              <p className="text-2xl text-primary">↓</p>
              <p><em>黑芥子酶作用（咀嚼/切碎）</em></p>
              <p className="text-2xl text-primary">↓</p>
              <p><strong>蘿蔔硫素（生物活性形式）</strong></p>
            </div>
          </div>

          <p className="text-text-primary/80 leading-relaxed mb-4">
            蘿蔔硫素被認為是西蘭花芽健康作用的主要"功臣"。在細胞和動物實驗中，它被發現可以：
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span className="text-text-primary/80">
                <strong>激活 Nrf2 通路</strong>：Nrf2 是細胞內一個重要的轉錄因子，能誘導多種抗氧化酶和解毒酶的表達
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span className="text-text-primary/80">
                <strong>支持 Phase II 解毒酶</strong>：比如谷胱甘肽 S-轉移酶（GST）、醌還原酶（NQO1）等，幫助肝臟代謝和清除有害物質
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              <span className="text-text-primary/80">
                <strong>調節炎症反應</strong>：部分研究表明蘿蔔硫素可能抑制某些促炎因子的釋放
              </span>
            </li>
          </ul>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg my-6">
            <p className="text-amber-900 flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <span>
                <strong>重要提示：</strong>上述機制大多來自細胞實驗或動物模型。在人體中的實際效果如何、需要多大劑量、對不同人羣是否同樣有效，還需要更多臨牀研究來驗證。
              </span>
            </p>
          </div>
        </section>

        {/* 第4節：科學證據 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 border-b border-champagne-gold/30 pb-3">
            4. 科學證據：從肝功能到代謝健康
          </h2>

          <p className="text-text-primary/80 leading-relaxed mb-6">
            雖然西蘭花芽和蘿蔔硫素還不是主流醫學的一線治療手段，但近年來確實有一些臨牀和流行病學研究探索了它們對肝臟及代謝健康的潛在影響。
          </p>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-6">
            4.1 人體試驗：脂肪肝與肝功能指標
          </h3>
          
          <div className="bg-white border border-champagne-gold/30 rounded-lg p-6 mb-6 shadow-sm">
            <h4 className="text-lg font-medium text-deep-brown mb-3">研究案例 1：非酒精性脂肪肝（NAFLD）</h4>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>研究設計：</strong>一項發表於 <em>World Journal of Gastroenterology</em>（2015）的小型隨機對照試驗（RCT），招募了部分被診斷為非酒精性脂肪肝的受試者。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>干預措施：</strong>受試者每日服用一定劑量的西蘭花芽提取物（標準化蘿蔔硫素含量）。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>結果觀察：</strong>相比對照組，干預組在數週後的肝酶水平（如 ALT、AST）出現一定程度下降，提示可能有助於改善肝臟炎症狀態。
            </p>
            <p className="text-text-primary/80 text-sm mt-4 italic">
              參考文獻：Kikuchi M, et al. <em>World J Gastroenterol.</em> 2015;21(43):12441–12448.
            </p>
          </div>

          <div className="bg-white border border-champagne-gold/30 rounded-lg p-6 mb-6 shadow-sm">
            <h4 className="text-lg font-medium text-deep-brown mb-3">研究案例 2：健康成年人的肝臟解毒標誌物</h4>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>研究設計：</strong>發表於 <em>Frontiers in Nutrition</em>（2022）的一項臨牀觀察，納入一組健康志願者。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>干預措施：</strong>連續攝入西蘭花芽飲品或提取物膠囊數週。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>結果觀察：</strong>部分受試者血液中的解毒酶活性有所上升，某些氧化應激標誌物（如丙二醛 MDA）略有下降。
            </p>
            <p className="text-text-primary/80 text-sm mt-4 italic">
              參考文獻：Satomi Y, et al. <em>Front Nutr.</em> 2022;9:876862.
            </p>
          </div>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            4.2 人體試驗：血糖與代謝綜合徵
          </h3>
          
          <p className="text-text-primary/80 leading-relaxed mb-4">
            除了肝臟，部分研究還關注蘿蔔硫素對血糖調節的影響（肝臟在糖代謝中扮演關鍵角色）：
          </p>

          <div className="bg-white border border-champagne-gold/30 rounded-lg p-6 mb-6 shadow-sm">
            <h4 className="text-lg font-medium text-deep-brown mb-3">研究案例 3：2型糖尿病患者</h4>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>研究設計：</strong>伊朗學者發表於 <em>Int J Food Sci Nutr</em>（2012）的試驗，招募一組 2 型糖尿病患者。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>干預措施：</strong>每日食用西蘭花芽粉。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>結果觀察：</strong>部分受試者在空腹血糖、胰島素抵抗指標（HOMA-IR）方面有改善趨勢，但樣本量較小，需要更大規模驗證。
            </p>
            <p className="text-text-primary/80 text-sm mt-4 italic">
              參考文獻：Bahadoran Z, et al. <em>Int J Food Sci Nutr.</em> 2012;63(7):767–771.
            </p>
          </div>

          <div className="bg-white border border-champagne-gold/30 rounded-lg p-6 mb-6 shadow-sm">
            <h4 className="text-lg font-medium text-deep-brown mb-3">研究案例 4：蘿蔔硫素對肥胖人羣的血糖控制</h4>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>研究設計：</strong>瑞典與美國學者合作，發表於 <em>Science Translational Medicine</em>（2017）。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>干預措施：</strong>給予肥胖且有 2 型糖尿病傾向的受試者高劑量西蘭花芽提取物（蘿蔔硫素）。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>結果觀察：</strong>研究發現空腹血糖、HbA1c 有下降，提示可能通過抑制肝臟糖異生來改善血糖控制。
            </p>
            <p className="text-text-primary/80 text-sm mt-4 italic">
              參考文獻：Axelsson AS, et al. <em>Sci Transl Med.</em> 2017;9(394):eaah4477.
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg my-6">
            <p className="text-blue-900">
              <strong>研究侷限性：</strong>
            </p>
            <ul className="mt-3 space-y-2 text-blue-900">
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>樣本量普遍較小，難以完全排除偏倚</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>干預時長和劑量差異較大，缺乏統一標準</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>部分試驗未進行長期隨訪，安全性和持久效果有待觀察</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>不同人羣（健康人、脂肪肝、糖尿病）反應可能不同</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 第5節：西蘭花芽與"護肝" */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 border-b border-champagne-gold/30 pb-3">
            5. 西蘭花芽與"護肝"：把機理和證據串起來
          </h2>

          <p className="text-text-primary/80 leading-relaxed mb-6">
            綜合前面的內容，我們可以梳理出西蘭花芽為何被視為"護肝"食材或補充劑的主要邏輯鏈條：
          </p>

          <div className="space-y-6">
            <div className="bg-gradient-to-r from-primary/5 to-transparent p-6 rounded-lg border-l-4 border-primary">
              <h3 className="text-xl font-medium text-deep-brown mb-3">
                5.1 激活 Nrf2 通路 → 增強抗氧化防禦
              </h3>
              <p className="text-text-primary/80 leading-relaxed">
                蘿蔔硫素被認為是 <strong>Nrf2（核因子E2相關因子2）</strong>的天然激活劑之一。Nrf2 激活後，會誘導一系列抗氧化酶和解毒酶基因的表達，包括：
              </p>
              <ul className="mt-3 space-y-2 text-text-primary/80 ml-6">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span><strong>谷胱甘肽相關酶</strong>（如 GST、GPx）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span><strong>超氧化物歧化酶（SOD）</strong>和<strong>過氧化氫酶（CAT）</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span><strong>血紅素加氧酶-1（HO-1）</strong>等</span>
                </li>
              </ul>
              <p className="text-text-primary/80 leading-relaxed mt-3">
                這些酶在肝臟中起到中和自由基、降低氧化應激的作用，從而可能減少肝細胞損傷。
              </p>
            </div>

            <div className="bg-gradient-to-r from-champagne-gold/10 to-transparent p-6 rounded-lg border-l-4 border-champagne-gold">
              <h3 className="text-xl font-medium text-deep-brown mb-3">
                5.2 支持 Phase II 解毒 → 加速有害物質代謝
              </h3>
              <p className="text-text-primary/80 leading-relaxed">
                肝臟的解毒過程通常分為兩個階段：
              </p>
              <ul className="mt-3 space-y-2 text-text-primary/80 ml-6">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span><strong>Phase I</strong>：通過細胞色素 P450 酶系將脂溶性毒物轉化為中間產物（有時反而更活躍/有毒）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span><strong>Phase II</strong>：將 Phase I 產物與谷胱甘肽、硫酸根、葡萄糖醛酸等結合，使其變得水溶性，便於排出體外</span>
                </li>
              </ul>
              <p className="text-text-primary/80 leading-relaxed mt-3">
                蘿蔔硫素能上調 <strong>Phase II 解毒酶</strong>（如 GST、UGT、NQO1），幫助肝臟更快、更安全地完成毒物代謝，減少中間產物在體內積累造成的損害。
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-transparent p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-xl font-medium text-deep-brown mb-3">
                5.3 調節炎症與細胞保護
              </h3>
              <p className="text-text-primary/80 leading-relaxed">
                部分研究表明，蘿蔔硫素可能抑制 <strong>NF-κB</strong>（核因子κB）等促炎通路的激活，減少炎症因子（如 TNF-α、IL-6）的釋放，對慢性肝損傷或脂肪肝相關炎症有一定緩解作用。
              </p>
              <p className="text-text-primary/80 leading-relaxed mt-3">
                同時，蘿蔔硫素還可能通過多種途徑保護肝細胞的線粒體功能，維持細胞能量代謝穩定，進一步降低肝細胞凋亡或壞死的風險。
              </p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-paper-bg rounded-lg border border-champagne-gold/30">
            <h4 className="text-lg font-medium text-deep-brown mb-3">小結</h4>
            <p className="text-text-primary/80 leading-relaxed">
              從理論機制上看，西蘭花芽中的蘿蔔硫素確實有多條通路可能支持肝臟健康。然而，<strong className="text-deep-brown">機制研究不等於臨牀治癒</strong>。實際應用時，還需考慮個體差異、劑量安全性、長期效果等多方面因素。
            </p>
          </div>
        </section>

        {/* 第6節：食物 vs 補充劑 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 border-b border-champagne-gold/30 pb-3">
            6. 食物 vs 補充劑：如何科學攝入
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-6">
            6.1 直接吃新鮮西蘭花芽
          </h3>
          <p className="text-text-primary/80 leading-relaxed mb-4">
            <strong>優點：</strong>
          </p>
          <ul className="space-y-2 mb-4 ml-6">
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>天然食材，除了蘿蔔硫素外還含有膳食纖維、維生素、礦物質</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>新鮮芽菜保留了黑芥子酶，咀嚼後可自然轉化出蘿蔔硫素</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>安全性相對較高，作為日常飲食的一部分食用</span>
            </li>
          </ul>

          <p className="text-text-primary/80 leading-relaxed mb-4">
            <strong>挑戰：</strong>
          </p>
          <ul className="space-y-2 mb-6 ml-6">
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>新鮮芽菜不易保存，容易腐爛或滋生細菌（需要特別注意食品安全）</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>每次食用量和活性成分濃度可能波動較大</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>部分人不喜歡芽菜的辛辣或苦澀味道</span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            6.2 西蘭花芽提取物（補充劑形式）
          </h3>
          <p className="text-text-primary/80 leading-relaxed mb-4">
            <strong>優點：</strong>
          </p>
          <ul className="space-y-2 mb-4 ml-6">
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>標準化劑量，每粒膠囊或每份粉劑的蘿蔔硫素含量相對固定</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>方便攜帶和長期保存，不受季節或新鮮度限制</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>部分產品會添加黑芥子酶或採用特殊工藝，確保蘿蔔硫素的生物利用度</span>
            </li>
          </ul>

          <p className="text-text-primary/80 leading-relaxed mb-4">
            <strong>注意事項：</strong>
          </p>
          <ul className="space-y-2 mb-6 ml-6">
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>需要選擇可信賴的品牌和產品，確保原料和生產工藝符合標準</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>不同產品的蘿蔔硫素含量和形式（游離態或前體）可能有差異，購買時需留意標籤</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>補充劑雖然方便，但不能完全替代均衡飲食中的其他營養素</span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            6.3 用量與頻率建議
          </h3>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <p className="text-text-primary/80 leading-relaxed mb-3">
              目前並沒有官方的"每日推薦攝入量"標準。不同研究使用的劑量從 <strong>每天幾十毫克到兩三百毫克蘿蔔硫素</strong>不等。
            </p>
            <p className="text-text-primary/80 leading-relaxed mb-3">
              <strong>一般建議：</strong>
            </p>
            <ul className="space-y-2 ml-6">
              <li className="flex items-start gap-2 text-text-primary/80">
                <span>•</span>
                <span>如果選擇新鮮芽菜，每天 50-100 克左右，搭配其他蔬菜一起食用</span>
              </li>
              <li className="flex items-start gap-2 text-text-primary/80">
                <span>•</span>
                <span>如果使用補充劑，請遵循產品標籤説明或諮詢專業醫師/營養師</span>
              </li>
              <li className="flex items-start gap-2 text-text-primary/80">
                <span>•</span>
                <span>長期或高劑量使用前，最好做一次健康評估，排除禁忌</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 第7節：安全性與注意事項 */}
        <section className="mb-12">
          <h2 className="text-3xl font-light text-deep-brown mb-6 border-b border-champagne-gold/30 pb-3">
            7. 安全性與注意事項
          </h2>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-6">
            7.1 一般安全性
          </h3>
          <p className="text-text-primary/80 leading-relaxed mb-4">
            對大多數健康成年人而言，適量食用西蘭花芽或攝入標準劑量的西蘭花芽提取物，通常被認為是<strong>相對安全</strong>的。但以下情況需要格外注意：
          </p>

          <div className="space-y-4 mb-6">
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
              <h4 className="font-medium text-red-900 mb-2">⚠️ 甲狀腺問題</h4>
              <p className="text-red-900 text-sm">
                十字花科蔬菜含有芥子油苷，大量攝入可能干擾甲狀腺對碘的吸收（致甲狀腺腫作用）。如果本身有甲狀腺功能減退或正在服用甲狀腺藥物，應在醫生指導下謹慎使用。
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
              <h4 className="font-medium text-red-900 mb-2">⚠️ 抗凝血藥物相互作用</h4>
              <p className="text-red-900 text-sm">
                西蘭花芽含一定量的維生素 K，可能影響華法林等抗凝血藥的效果。如正在服用此類藥物，請諮詢醫生再決定是否補充。
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
              <h4 className="font-medium text-red-900 mb-2">⚠️ 孕期與哺乳期</h4>
              <p className="text-red-900 text-sm">
                雖然十字花科蔬菜本身是健康食材，但高劑量補充劑在孕期和哺乳期的安全性數據有限。建議孕婦或哺乳期婦女諮詢醫生後再使用。
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
              <h4 className="font-medium text-red-900 mb-2">⚠️ 消化道敏感</h4>
              <p className="text-red-900 text-sm">
                部分人食用後可能出現胃脹、腹瀉或輕微不適，這與十字花科蔬菜含有的硫化物或纖維有關。如有嚴重不適，應停止食用並就醫。
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            7.2 食品安全：新鮮芽菜的細菌風險
          </h3>
          <p className="text-text-primary/80 leading-relaxed mb-4">
            新鮮芽菜（包括西蘭花芽）在温暖、潮濕的環境中生長，容易滋生細菌（如沙門氏菌、大腸桿菌）。美國 FDA 和多個食品安全機構曾發佈過關於芽菜安全的警示：
          </p>
          <ul className="space-y-2 mb-6 ml-6">
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>購買時選擇信譽好的供應商，查看保質期和儲存條件</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>食用前務必清洗乾淨，有條件可稍加熱處理（但加熱會破壞部分黑芥子酶）</span>
            </li>
            <li className="flex items-start gap-2 text-text-primary/80">
              <span>•</span>
              <span>免疫力低下、老年人、孕婦、幼兒等高風險人羣應謹慎食用生芽菜</span>
            </li>
          </ul>

          <h3 className="text-2xl font-light text-deep-brown mb-4 mt-8">
            7.3 不能替代醫療
          </h3>
          <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6">
            <p className="text-yellow-900 font-medium mb-3">
              ⚠️ 重要聲明
            </p>
            <p className="text-yellow-900 leading-relaxed">
              西蘭花芽或蘿蔔硫素<strong>不是藥物</strong>，也不能替代任何正規醫學診斷和治療。如果您已被診斷有肝病（如肝炎、肝硬化、肝癌等），或懷疑自己有肝臟問題，請務必及時就醫，遵循醫囑進行治療。
            </p>
            <p className="text-yellow-900 leading-relaxed mt-3">
              本文所述的"支持肝臟健康""日常養護"等表述，僅指在健康或亞健康狀態下，通過合理膳食或營養補充來維持肝臟正常功能，而非治療疾病。
            </p>
          </div>
        </section>

        {/* 參考文獻 */}
        <section className="mb-12 bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-light text-deep-brown mb-6 border-b border-gray-300 pb-3">
            參考文獻
          </h2>
          <ol className="space-y-4 text-sm text-text-primary/80">
            <li>
              <strong>Kikuchi M, et al.</strong> Sulforaphane-rich broccoli sprout extract improves hepatic abnormalities in male subjects. 
              <em> World J Gastroenterol.</em> 2015;21(43):12441–12448. 
              <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4658638/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [PubMed]
              </a>
            </li>
            <li>
              <strong>Satomi Y, et al.</strong> Effect of Broccoli Sprouts on the Detoxification Enzyme System in Healthy Volunteers. 
              <em> Front Nutr.</em> 2022;9:876862. 
              <a href="https://www.frontiersin.org/articles/10.3389/fnut.2022.876862/full" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [Full Text]
              </a>
            </li>
            <li>
              <strong>Bahadoran Z, et al.</strong> Broccoli sprouts reduce oxidative stress in type 2 diabetes: a randomized double-blind clinical trial. 
              <em> Int J Food Sci Nutr.</em> 2012;63(7):767–771. 
              <a href="https://pubmed.ncbi.nlm.nih.gov/22537070/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [PubMed]
              </a>
            </li>
            <li>
              <strong>Axelsson AS, et al.</strong> Sulforaphane reduces hepatic glucose production and improves glucose control in patients with type 2 diabetes. 
              <em> Sci Transl Med.</em> 2017;9(394):eaah4477. 
              <a href="https://www.science.org/doi/10.1126/scitranslmed.aah4477" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [DOI]
              </a>
            </li>
            <li>
              <strong>Yan T, et al.</strong> Sulforaphane in liver diseases: a literature review of its therapeutic mechanisms and clinical effects. 
              <em> Front Pharmacol.</em> 2023;14:1256029. 
              <a href="https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2023.1256029/full" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [Full Text]
              </a>
            </li>
            <li>
              <strong>Baralić I, et al.</strong> Safety and Toxicology of Sulforaphane: A Review. 
              <em> Int J Mol Sci.</em> 2024;25(1):416. 
              <a href="https://www.mdpi.com/1422-0067/25/1/416" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [Full Text]
              </a>
            </li>
            <li>
              <strong>Houghton CA.</strong> Sulforaphane: Its "Coming of Age" as a Clinically Relevant Nutraceutical in the Prevention and Treatment of Chronic Disease. 
              <em> Oxid Med Cell Longev.</em> 2016;2016:7857186. 
              <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5069479/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [PubMed]
              </a>
            </li>
            <li>
              <strong>Cascajosa-Lira A, et al.</strong> Sulforaphane and its effects on the cellular and molecular mechanisms related to liver health. 
              <em> Toxicol Lett.</em> 2024;395:1-14. 
              <a href="https://www.sciencedirect.com/science/article/pii/S0378427424004582" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [ScienceDirect]
              </a>
            </li>
            <li>
              <strong>U.S. FDA.</strong> Guidance for Industry: Reducing Microbial Food Safety Hazards for Sprouted Seeds. 
              <a href="https://www.fda.gov/food/guidanceregulation/guidancedocumentsregulatoryinformation/ucm120244.htm" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [FDA Website]
              </a>
            </li>
            <li>
              <strong>Colorado State University Extension.</strong> Safe Handling of Raw Produce and Fresh-Squeezed Fruit and Vegetable Juices. 
              <a href="https://extension.colostate.edu/topic-areas/nutrition-food-safety-health/safe-handling-of-raw-produce-and-fresh-squeezed-fruit-and-vegetable-juices-9-369/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [CSU Extension]
              </a>
            </li>
            <li>
              <strong>UC Agriculture & Natural Resources.</strong> Growing Sprouts at Home. Publication 8151. 
              <a href="https://anrcatalog.ucanr.edu/pdf/8151.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [PDF]
              </a>
            </li>
            <li>
              <strong>Healthline.</strong> Broccoli Sprouts: Benefits, Nutrition, and How to Eat Them. 
              <a href="https://www.healthline.com/nutrition/broccoli-sprouts" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                [Article]
              </a>
            </li>
          </ol>
        </section>

        {/* Whitepaper Download CTA */}
        <section className="mt-16 mb-12 bg-gradient-to-br from-primary/5 to-champagne-gold/10 border border-primary/20 rounded-lg p-8">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-light text-deep-brown mb-4">
              {tHealth('whitepaper.ctaTitle')}
            </h3>
            <p className="text-text-primary/80 leading-relaxed mb-6">
              {tHealth('whitepaper.ctaDescription')}
            </p>
            {/* TODO: Final PDF file will be generated from docs/livboss-broccoli-liver-whitepaper.md */}
            <Link
              href="/docs/livboss-broccoli-liver-whitepaper.pdf"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {tHealth('whitepaper.ctaButton')}
            </Link>
          </div>
        </section>

        {/* 免責聲明 */}
        <section className="mt-12 p-6 bg-gray-100 border-l-4 border-gray-400 rounded-r-lg">
          <h3 className="text-lg font-medium text-gray-800 mb-3">免責聲明</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            本文內容僅供科普和一般性參考，不構成任何醫療建議或專業指導。文中提及的研究結果可能因樣本量、方法學差異等原因存在侷限性。讀者在考慮使用西蘭花芽或相關補充劑前，應諮詢合格的醫療專業人員。LivBoss及本文作者不對因使用本文信息而產生的任何直接或間接後果承擔責任。
          </p>
        </section>
    </>
  );
}
