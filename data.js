// Dữ liệu gốc được đồng bộ từ trang Notion "Kinh tế chính trị MLN"
// Kèm gợi ý mục "Liên hệ thực tế" (người dùng có thể tự chỉnh sửa mọi nội dung)

const INITIAL_QUESTIONS = [
  {
    id: "cau-3",
    title: "Câu 3: Phân tích nội dung tái sản xuất của cải vật chất.",
    theoryHtml: `
      <ul>
        <li>Quá trình sản xuất của cải vật chất được lặp đi lặp lại thường xuyên và phục hồi ko ngừng được gọi là tái sản xuất.</li>
        <li>Tái sản xuất của cải vật chất là quá trình tái tạo ra tư liệu sản xuất và tư liệu tiêu dùng đảm bảo cho sự tồn tại và phát triển của XH.
          <div class="callout-arrow">⇒ Sở dĩ vì của cải vật chất luôn bị tiêu hao cùng với quá trình sản xuất và tiêu dùng. Nếu ko có quá trình này, tức của cải vật chất ko đc tái tạo, thì các chu kỳ sản xuất sau ko thể diễn ra bình thường, XH ko thể tồn tại và phát triển.</div>
          <ul>
            <li>TSX TLSX quyết định TSX TLTD</li>
            <li>TSX TLTD quyết định TSX SLĐ của con người</li>
          </ul>
        </li>
        <li>Được phản ánh qua GNP và GDP.</li>
        <li>Quy mô và tốc độ tăng trưởng của cải vật chất phụ thuộc vào quy mô và hiệu quả sử dụng các nguồn lực như: tài nguyên thiên nhiên, vốn, khối lượng lao động và NSLĐ (<b>NSLĐ là nhân tố vô hạn</b>).</li>
      </ul>
    `,
    practiceHtml: `
      <ul>
        <li><b>Tại Việt Nam:</b> Chuyển dịch từ tăng trưởng theo chiều rộng (dựa vào tài nguyên, lao động giá rẻ) sang tái sản xuất mở rộng theo chiều sâu dựa vào năng suất lao động, đổi mới sáng tạo và chuyển đổi số.</li>
        <li><b>Liên hệ doanh nghiệp:</b> Các nhà máy sản xuất trích lập khấu hao để thay mới máy móc (TSX TLSX) và trả lương, phúc lợi để người lao động tái tạo sức lao động (TSX SLĐ).</li>
        <li><b>Liên hệ bản thân:</b> Nâng cao năng suất học tập, kỹ năng chuyên môn để tạo ra giá trị cao hơn cho xã hội.</li>
      </ul>
    `
  },
  {
    id: "cau-4",
    title: "Câu 4: Phân tích các yếu tố ảnh hưởng đến tăng trưởng kinh tế.",
    theoryHtml: `
      <ol>
        <li>Vốn</li>
        <li>Nguồn nhân lực</li>
        <li>Khoa học công nghệ</li>
        <li>Cơ cấu kinh tế</li>
        <li>Điều kiện chính trị - xã hội</li>
      </ol>
    `,
    practiceHtml: `
      <ul>
        <li><b>Vốn:</b> Việt Nam thu hút mạnh vốn FDI (Samsung, Intel, LG...) và đẩy mạnh đầu tư công vào hạ tầng giao thông (cao tốc Bắc - Nam, sân bay Long Thành).</li>
        <li><b>Nguồn nhân lực &amp; KHCN:</b> Đầu tư đào tạo nhân lực bán dẫn, AI và ứng dụng tự động hóa giúp nâng cao chất lượng tăng trưởng GDP.</li>
        <li><b>Chính trị - xã hội:</b> Môi trường chính trị ổn định là lợi thế lớn giúp Việt Nam trở thành điểm đến an toàn của chuỗi cung ứng toàn cầu.</li>
      </ul>
    `
  },
  {
    id: "cau-5",
    title: "Câu 5: Phân tích điều kiện ra đời, tồn tại của sản xuất hàng hoá.",
    theoryHtml: `
      <p>SXHH là kiểu tổ chức kinh tế mà ở đó sản phẩm được sản xuất ra để trao đổi, mua bán trên thị trường.</p>
      <ol>
        <li><b>Phân công lao động XH</b></li>
        <li><b>Sự tách biệt tương đối về mặt kinh tế giữa các chủ thể SX.</b></li>
      </ol>
    `,
    practiceHtml: `
      <ul>
        <li><b>Phân công lao động xã hội hiện đại:</b> Các vùng kinh tế chuyên môn hóa rõ rệt (ĐBSCL trồng lúa/thủy sản, Tây Nguyên trồng cà phê, các khu công nghiệp sản xuất linh kiện điện tử).</li>
        <li><b>Sự tách biệt về kinh tế:</b> Kinh tế Việt Nam tồn tại nhiều thành phần sở hữu (nhà nước, tư nhân, FDI, hợp tác xã), mỗi doanh nghiệp hạch toán độc lập nên bắt buộc phải trao đổi, mua bán qua thị trường.</li>
      </ul>
    `
  },
  {
    id: "cau-6",
    title: "Câu 6: Phân tích thuộc tính của hàng hoá.",
    theoryHtml: `
      <p><b>Hai thuộc tính của hàng hoá:</b></p>
      <ul>
        <li><b>Giá trị sử dụng hàng hoá</b> là công dụng của vật phẩm có thể thoả mãn nhu cầu nào đó của con người.
          <ul>
            <li>Đây là thuộc tính tự nhiên của hàng hoá, là một phạm trù vĩnh viễn, tồn tại trong mọi kiểu tổ chức kinh tế, mọi phương thức sản xuất.</li>
            <li>GTSD của HH được phát hiện dần trong quá trình phát triển của KHCN và LLSX → <i>Vd: gạo (ăn → hồ dán, nấu rượu)</i>.</li>
            <li>Ko phải là GTSD cho người sản xuất trực tiếp mà là GTSD cho xã hội, cho người khác, thông qua trao đổi trên thị trường.</li>
            <li>Trong nền SXHH, vật mang GTSD đồng thời là vật mang GT trao đổi.</li>
          </ul>
        </li>
        <li><b>Giá trị hàng hoá</b> là hao phí lao động của người sản xuất hàng hoá kết tinh trong hàng hoá đó.
          <ul>
            <li>Hao phí lao động của người sản xuất hàng hoá là cơ sở chung cho sự trao đổi giữa tất cả hàng hoá → hàng hoá có giá trị.</li>
            <li><b>Giá trị là cơ sở của giá trị trao đổi</b>, là nội dung bên trong; <b>Còn giá trị trao đổi chỉ là hình thức biểu hiện bên ngoài</b> của giá trị khi trao đổi.</li>
            <li>Giá trị hàng hoá biểu hiện quan hệ giữa những người sản xuất hàng hoá.</li>
            <li>Trao đổi hàng hoá thực chất là trao đổi lao động ẩn giấu trong các hàng hoá với nhau.</li>
          </ul>
          <div class="callout-arrow">⇒ Là phạm trù lịch sử, chỉ tồn tại trong những phương thức sản xuất có sản xuất hàng hoá.</div>
        </li>
        <li><b>Mối quan hệ giữa hai thuộc tính của hàng hoá:</b>
          <ul>
            <li><b>Tính thống nhất:</b> giá trị và giá trị sử dụng cùng tồn tại trong hàng hoá, quá trình tạo ra GTSD đồng thời quá trình tạo ra GT ⇒ thiếu 1 trong 2 thì vật phẩm ko phải là hàng hoá.</li>
            <li><b>Mâu thuẫn:</b>
              <ul>
                <li>Với tư cách là GTSD thì các hàng hoá ko đồng nhất về chất.</li>
                <li>Với tư cách là GT thì các hàng hoá đồng nhất về chất, đều là sự kết tinh của lao động.</li>
                <li>Giá trị được thực hiện trước trong lưu thông, còn GTSD được thực hiện sau trong tiêu dùng.</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    `,
    practiceHtml: `
      <ul>
        <li><b>Với doanh nghiệp Việt Nam:</b> Để bán được hàng (thực hiện giá trị), doanh nghiệp phải nâng cao chất lượng, mẫu mã, tính năng (GTSD) phù hợp thị hiếu, như nông sản đạt chuẩn VietGAP/GlobalGAP để xuất khẩu.</li>
        <li><b>Mâu thuẫn GT – GTSD trên thực tế:</b> Nếu hàng hóa tồn kho, không bán được thì giá trị không thực hiện được dù sản phẩm vẫn có công dụng.</li>
      </ul>
    `
  },
  {
    id: "cau-7",
    title: "Câu 7: Phân tích tính chất hai mặt của Lao động SXHH.",
    theoryHtml: `
      <div class="callout-arrow">⇒ Hàng hoá có hai thuộc tính là do lao động của người sản xuất hàng hoá có tính chất 2 mặt: <b>Lao động cụ thể</b> và <b>Lao động trừu tượng</b>.</div>
      <ul>
        <li><b>Lao động cụ thể:</b> là lao động có ích dưới một hình thức cụ thể của những ngành nghề chuyên môn nhất định.
          <ul>
            <li>Mỗi LĐCT có mục đích, đối tượng, công cụ, phương pháp và kết quả lao động khác nhau.</li>
            <li>LĐCT tạo ra GTSD của hàng hoá, là một phạm trù vĩnh viễn. LLSX càng phát triển thì LĐCT càng đa dạng và phong phú → Sản phẩm tạo ra cũng ngày càng phong phú.</li>
            <li>LĐCT: lao động của những người sản xuất hàng hoá không giống nhau và không thể so sánh với nhau về lượng → Chất của giá trị hàng hoá ko thể là LĐCT.</li>
          </ul>
        </li>
        <li><b>Lao động trừu tượng:</b> là lao động của người sản xuất hàng hoá đã gạt bỏ hình thức biểu hiện cụ thể của nó để quy về cái chung, đồng nhất, đó là hao phí sức lao động, tiêu hao thần kinh, cơ bắp của người sản xuất hàng hoá.
          <ul>
            <li>Quá trình lao động, họ đều bị hao phí cả về thần kinh và cơ bắp → là cơ sở để họ có thể trao đổi sản phẩm cho nhau trên thị trường theo một tỷ lệ nhất định.</li>
            <li>Lao động trừu tượng đã tạo ra GT của hàng hoá, là một phạm trù lịch sử, gắn với SXHH, chỉ có trong nền SXHH.</li>
          </ul>
        </li>
        <li><b>Mối quan hệ giữa LĐCT và LĐTT:</b>
          <ul>
            <li>LĐCT và LĐTT của người SXHH là hai mặt của một quá trình diễn ra đồng thời, vừa thống nhất vừa mâu thuẫn.</li>
            <li>Lao động cụ thể là biểu hiện của lao động tư nhân. Việc sản xuất ra cái gì, sản xuất bao nhiêu, ntn, với TLLĐ và ĐTLĐ nào là việc riêng của cá nhân mỗi người sản xuất.</li>
            <li>Lao động trừu tượng là biểu hiện của LĐXH. Việc trao đổi sản phẩm với nhau phải quy về lao động chung đồng nhất - lao động trừu tượng.</li>
            <li>Trong nền SXHH, LĐTN và LĐXH có mâu thuẫn với nhau:
              <ul>
                <li>SP do những người SXHH riêng biệt tạo ra có thể ko ăn khớp với nhu cầu của XH, dẫn đến tình trạng một số hàng hoá ko bán đc, ko thực hiện đc giá trị.</li>
                <li>Mức hao phí lao động cá biệt của ng SXHH có thể cao / thấp hơn so với mức tiêu hao mà XH có thể chấp nhận đc:
                  <ul>
                    <li>Hao phí lao động cá biệt &gt; hao phí mà XH có thể chấp nhận → hàng hoá ko bán đc, ko thu hồi đủ lao động đã bỏ ra.</li>
                    <li>Ngược lại → ng sản xuất sẽ bán đc hàng và có lãi.</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    `,
    practiceHtml: `
      <ul>
        <li><b>Mâu thuẫn LĐTN – LĐXH tại Việt Nam:</b> Tình trạng "được mùa mất giá" ở một số loại nông sản (thanh long, dưa hấu) khi nông dân sản xuất tự phát không gắn với nhu cầu thị trường.</li>
        <li><b>Giải pháp thực tế:</b> Doanh nghiệp phải nghiên cứu thị trường, tối ưu quy trình để giảm chi phí sản xuất cá biệt thấp hơn mức trung bình của ngành thì mới có lợi nhuận bền vững.</li>
      </ul>
    `
  },
  {
    id: "cau-8",
    title: "Câu 8: Phân tích nhân tố ảnh hưởng đến lượng giá trị của một đơn vị hàng hoá.",
    theoryHtml: `
      <div class="callout-arrow">⇒ Lượng giá trị hàng hoá là lượng lao động tiêu hao để sản xuất ra hàng hoá, được tính bằng thời gian lao động (ngày, giờ, …), nhưng là <b>thời gian lao động XH cần thiết</b> chứ không phải thời gian lao động cá biệt.</div>
      <ul>
        <li><b>Các nhân tố ảnh hưởng:</b>
          <ul>
            <li><b>NSLĐ</b> là năng lực sản xuất của người lao động, được tính bằng số lượng SP làm ra trên 1 đơn vị thời gian hay số lượng thời gian hao phí để sản xuất ra 1 đơn vị sản phẩm.
              <ul>
                <li>Khi NSLĐ tăng → lượng thời gian LĐXH cần thiết để SX ra 1 đơn vị hàng hoá giảm, giá trị của 1 đơn vị hàng hoá giảm xuống tương ứng, nhưng tổng giá trị ko thay đổi.</li>
              </ul>
            </li>
            <li><b>CĐLĐ</b> là mức độ khẩn trương, tích cực của hoạt động lao động sản xuất.
              <ul>
                <li>Tăng CĐLĐ là tăng mức độ khẩn trương, tích cực của lao động → số lượng hàng hoá làm ra tăng → Tổng GTHH tăng tương ứng, giá trị 1 đơn vị hàng hoá không đổi.</li>
              </ul>
            </li>
            <li><b>Tính chất phức tạp hay giản đơn của lao động:</b>
              <ul>
                <li>Trong nền SXHH, những người SX có sự khác nhau về mức độ thành thạo và trình độ nghề nghiệp.</li>
                <li>Lao động giản đơn là lao động bình thường ko cần phải trải qua đào tạo cũng có thể thực hiện được.</li>
                <li>Lao động phức tạp là lao động đòi hỏi phải được đào tạo, huấn luyện mới tiến hành đc.</li>
              </ul>
              <div class="callout-arrow">⇒ Trong cùng 1 khoảng thời gian, lao động phức tạp sẽ tạo ra được nhiều lượng giá trị hơn nhiều so với lao động giản đơn.</div>
            </li>
          </ul>
        </li>
      </ul>
    `,
    practiceHtml: `
      <ul>
        <li><b>Tăng NSLĐ:</b> Ứng dụng dây chuyền tự động, robot và AI giúp giảm giá thành từng chiếc điện thoại, ô tô điện, tăng sức cạnh tranh.</li>
        <li><b>Lao động phức tạp:</b> Kỹ sư phần mềm, bác sĩ chuyên khoa, chuyên gia thiết kế vi mạch tạo ra giá trị cao gấp nhiều lần lao động phổ thông → Lý do cần đầu tư mạnh cho giáo dục đại học và đào tạo nghề.</li>
      </ul>
    `
  },
  {
    id: "cau-9",
    title: "Câu 9: Phân tích quy luật giá trị.",
    theoryHtml: `
      <div class="callout-arrow">⇒ Quy luật giá trị là quy luật kinh tế cơ bản của SXHH, là cơ sở của hệ thống các quy luật trong nền SXHH. Ở đâu có SX và lưu thông hàng hoá, ở đó quy luật giá trị hoạt động và phát huy tác dụng.</div>
      <ul>
        <li>QLGT yêu cầu việc sản xuất và trao đổi hàng hoá phải được thực hiện theo hao phí lao động XH cần thiết.</li>
        <li>Ng SX muốn bán được hàng hoá trên thị trường thì hao phí lao động cá biệt phải phù hợp với hao phí lao động xã hội cần thiết.</li>
        <li>Trong trao đổi phải tiến hành nguyên tắc ngang giá, lấy giá trị làm cơ sở, ko dựa trên giá trị riêng biệt → Chỉ có như vậy mới bù đắp được chi phí cho ng SX và có lãi để tái sản xuất mở rộng.</li>
        <li>QLGT hoạt động và phát huy tác dụng thông qua sự vận động giá cả quanh trục giá trị, dưới tác động của quan hệ cung cầu.</li>
        <li><b>Trong kinh tế hàng hoá, quy luật giá trị có tác động cơ bản sau:</b>
          <ul>
            <li>Tự phát điều tiết sản xuất và lưu thông hàng hoá.</li>
            <li>Kích thích cải tiến kỹ thuật, hợp lí hoá sản xuất, tăng năng suất lao động xã hội.</li>
            <li>Phân hoá những người sản xuất thành những người giàu, người nghèo một cách tự phát, làm nảy sinh quan hệ SX TBCN.</li>
          </ul>
        </li>
      </ul>
    `,
    practiceHtml: `
      <ul>
        <li><b>Điều tiết sản xuất &amp; lưu thông:</b> Khi giá sầu riêng hoặc cà phê tăng cao do cầu vượt cung, nguồn lực (đất, vốn, lao động) tự động dịch chuyển vào ngành này; hàng hóa chảy từ nơi giá thấp đến nơi giá cao.</li>
        <li><b>Vai trò Nhà nước Việt Nam:</b> Vận dụng mặt tích cực (khuyến khích đổi mới công nghệ) và hạn chế mặt trái phân hóa giàu nghèo thông qua thuế lũy tiến, an sinh xã hội, hỗ trợ vùng sâu vùng xa.</li>
      </ul>
    `
  },
  {
    id: "cau-10",
    title: "Câu 10: Phân tích quy luật cạnh tranh.",
    theoryHtml: `
      <div class="callout-arrow">⇒ Quy luật cạnh tranh là quy luật kinh tế điều tiết một cách khách quan mối quan hệ ganh đua kinh tế giữa các chủ thể sản xuất trong sản xuất và trao đổi hàng hoá.</div>
      <p>Khi đã tham gia thị trường, bên cạnh việc phối hợp, hợp tác, các chủ thể sản xuất kinh doanh → ganh đua → giành giật ưu thế về sản xuất, tiêu thụ qua đó thu lợi ích tối đa.</p>
      <ul>
        <li><b>Trong kinh tế hàng hoá, cạnh tranh có thể diễn ra:</b>
          <ul>
            <li>Giữa các chủ thể trong nội bộ ngành.</li>
            <li>Diễn ra giữa các chủ thể thuộc các ngành khác nhau.</li>
            <li>Giữa ng SX với ng tiêu dùng.</li>
            <li>Giữa ng SX và SX.</li>
            <li>Giữa ng tiêu dùng và tiêu dùng.</li>
          </ul>
        </li>
        <li><b>Cạnh tranh đòi hỏi:</b>
          <ul>
            <li>Nhà sản xuất làm mọi khả năng để hàng hoá chiếm đc thiện cảm và sự chấp nhận của ng tiêu dùng.</li>
            <li>Người bán và người mua phải nghiên cứu thị trường để có quyết định đúng đắn.</li>
          </ul>
        </li>
        <li>Cạnh tranh tạo động lực mạnh mẽ thúc đẩy sản xuất phát triển ⇒ Nó sàng lọc những người sản xuất, kinh doanh, thúc đẩy nâng cao năng suất, chất lượng và hiệu quả của các hoạt động kinh tế.</li>
        <li>Tuy nhiên cạnh tranh ko lành mạnh ⇒ gây tổn hại môi trường kinh doanh, làm xuất hiện và phát triển các hình thức lừa đảo, đầu cơ, làm hàng giả, trốn thuế, …; gây lãng phí nguồn lực, thất nghiệp, lạm phát, phân hoá giàu nghèo, …</li>
      </ul>
    `,
    practiceHtml: `
      <ul>
        <li><b>Tích cực:</b> Cạnh tranh giữa các sàn TMĐT (Shopee, TikTok Shop, Lazada) hay các hãng xe công nghệ (Grab, Xanh SM, Be) giúp người tiêu dùng có giá tốt hơn, giao hàng nhanh hơn và dịch vụ tốt hơn.</li>
        <li><b>Tiêu cực &amp; quản lý:</b> Tình trạng hàng giả, quảng cáo sai sự thật, bán phá giá đòi hỏi Luật Cạnh tranh và cơ quan quản lý thị trường kiểm soát chặt chẽ.</li>
      </ul>
    `
  },
  {
    id: "cau-11",
    title: "Câu 11: Phân tích mâu thuẫn của công thức chung của tư bản.",
    theoryHtml: `
      <p>Tiền là một loại hàng hoá đặc biệt được tách ra làm vật ngang giá chung cho tất cả các loại hàng hoá.</p>
      <ul>
        <li>Tiền trong lưu thông hàng hoá giản đơn: <b>H - T - H’</b></li>
        <li>Tiền trong nền sản xuất hàng hoá TBCN: <b>T - H - T’</b></li>
      </ul>
      <p>Công thức <b>T - H - T’</b> cho thấy: khi tiền bỏ vào lưu thông nó sẽ tăng thêm một lượng giá trị nhất định <b>T’ = T + t</b>. ⇒ Dường như GTTD đã đc tạo ra trong lưu thông.</p>
      <ul>
        <li>Lưu thông chính là quá trình diễn ra các hành vi mua và bán hàng hoá. Nếu mua-bán theo nguyên tắc ngang giá thì chỉ diễn ra sự thay đổi hình thái giá trị. Tổng lượng giá trị trong tay mỗi người tham gia trao đổi trước và sau vẫn ko thay đổi.</li>
        <li>Trong TH trao đổi ko ngang giá:
          <ul>
            <li>Nếu hàng hoá đc bán cao hơn giá trị → ng bán đc lợi.</li>
            <li>Nếu hàng hoá đc bán thấp hơn giá trị → ng mua đc lợi.</li>
            <li>Trong nền kinh tế TT → mỗi ng đều đóng vai trò là người bán và ng mua. Lợi khi bán → thiệt khi mua.</li>
          </ul>
        </li>
        <li>Trong TH có ng chuyên mua rẻ, bán đắt thì tổng giá trị trong toàn XH cũng ko tăng lên.</li>
      </ul>
      <div class="callout-arrow">⇒ Lưu thông hay trao đổi hàng hoá ko hề tạo ra giá trị, do đó cũng ko tạo ra giá trị thặng dư. Nhưng, nếu ko có quá trình lưu thông, tức là tiền để trong tủ sắt, hàng hoá để trong kho, thì cũng ko có giá trị thặng dư.</div>
      <div class="callout-arrow">⇒ Như vậy, GTTD vừa đc tạo ra trong quá trình lưu thông, lại vừa ko đc tạo ra trong quá trình lưu thông. → <b>Mâu thuẫn.</b></div>
      <p><b>Bí mật:</b> Nhà tư bản đã mua 1 loại hàng hoá đặc biệt đó là <b>hàng hoá SLĐ (sức lao động)</b>.</p>
    `,
    practiceHtml: `
      <ul>
        <li><b>Thực tiễn đầu tư &amp; kinh doanh:</b> Tiền nhàn rỗi để yên không sinh lời; nhưng chỉ "lướt sóng" đầu cơ cũng không tạo ra của cải mới cho toàn xã hội. Giá trị mới chỉ thực sự sinh ra khi vốn kết hợp với sức lao động trong sản xuất, sáng tạo sản phẩm/dịch vụ.</li>
        <li><b>Thị trường lao động:</b> Doanh nghiệp trả lương để tuyển dụng nhân sự (mua sức lao động), từ đó tạo ra giá trị gia tăng lớn hơn chi phí lương.</li>
      </ul>
    `
  },
  {
    id: "cau-12",
    title: "Câu 12: Các phương pháp sản xuất giá trị thặng dư.",
    theoryHtml: `
      <p>Giá trị thặng dư là phần tiền dôi ra ngoài giá trị sức lao động do công nhân tạo ra.</p>
      <ol>
        <li><b>Phương pháp sản xuất GTTD tuyệt đối:</b>
          <p>Là phương pháp làm tăng giá trị thặng dư bằng cách kéo dài thời gian lao động trong ngày trong khi NSLĐ, thời gian lao động tất yếu ko thay đổi.</p>
          <p><i>→ Để có đc nhiều GTTD, nhà tư bản tìm mọi cách để kéo dài ngày lao động.</i></p>
          <ul>
            <li>Tuy nhiên, độ dài ngày lao động chịu sự giới hạn về mặt sinh lý → ko thể kéo dài tới 24h.</li>
            <li>Hơn nữa công nhân luôn đấu tranh đòi rút ngắn thời gian lao động.</li>
          </ul>
        </li>
        <li><b>Phương pháp sản xuất GTTD tương đối:</b>
          <p>Là phương pháp làm tăng giá trị thặng dư bằng cách rút ngắn thời gian lao động tất yếu, do đó thời gian lao động thặng dư tăng lên trong điều kiện độ dài ngày lao động ko đổi (thậm chí có thể rút ngắn).</p>
          <div class="callout-arrow">→ Muốn rút ngắn TGLĐ tất yếu → Phải hạ thấp giá trị hàng hoá SLĐ → GTHH SLĐ đc đo gián tiếp thông qua giá trị các TL sinh hoạt và dịch vụ cần thiết cho việc tái sx SLĐ. ⇒ Giảm GT SLĐ thì phải giảm TGLĐ XH cần thiết để sản xuất ra các TLSH và dịch vụ cần thiết, tức là phải tăng NSLĐ trong các ngành SX ra TLSH và các ngành sản xuất tư liệu sản xuất để làm ra các tư liệu sinh hoạt và dịch vụ đó.</div>
        </li>
        <li><b>Giá trị thặng dư siêu ngạch:</b> là phần giá trị thặng dư thu được do đi đầu trong cải tiến kỹ thuật, áp dụng công nghệ mới vào sản xuất làm cho giá trị cá biệt của hàng hoá thấp hơn giá trị xã hội của nó.</li>
      </ol>
    `,
    practiceHtml: `
      <ul>
        <li><b>GTTD tuyệt đối:</b> Hiện tượng tăng ca (OT) kéo dài trong các ngành gia công dệt may, da giày; Bộ luật Lao động Việt Nam quy định giới hạn giờ làm thêm để bảo vệ người lao động.</li>
        <li><b>GTTD tương đối &amp; siêu ngạch:</b> Các doanh nghiệp tiên phong ứng dụng AI, dây chuyền tự động hóa (như Vinamilk với trang trại bò sữa công nghệ cao, FPT với giải pháp số) giúp hạ giá thành cá biệt và thu lợi nhuận vượt trội.</li>
      </ul>
    `
  },
  {
    id: "cau-13",
    title: "Câu 13: Phân tích quy luật giá trị thặng dư.",
    theoryHtml: `
      <p>Quy luật GTTD là quy luật kinh tế cơ bản của CNTB. Nội dung của quy luật là SX ngày càng nhiều GTTD cho nhà tư bản bằng cách bóc lột công nhân làm thuê.</p>
      <p>Sản xuất ra ngày càng nhiều GTTD là mục đích của nền sản xuất TBCN, và vì GTTD bóc lột được là nguồn gốc sự giàu có của giai cấp tư sản, nên để duy trì và tăng cường sự giàu có này, giai cấp tư sản luôn tìm mọi biện pháp để sản xuất ra nhiều GTTD hơn.</p>
      <p><b>Các biện pháp áp dụng:</b></p>
      <ul>
        <li>Mở rộng quy mô sản xuất → tăng quy mô bóc lột.</li>
        <li>Kéo dài ngày lao động.</li>
        <li>Tăng cường độ lao động.</li>
        <li>Ứng dụng thành tựu KHCN.</li>
      </ul>
      <div class="callout-arrow">⇒ Phần lớn GTTD được đưa lại tái đầu tư, mua thêm TLSX, SLĐ để phục vụ cho mục đích thu được GTTD ngày càng nhiều hơn.</div>
      <p>Ở đâu có SX GTTD thì ở đó có CNTB, ngược lại ở đâu có TBCN thì ở đó có SX GTTD.</p>
      <p>SX ngày càng nhiều GTTD là nhân tố bảo đảm sự tồn tại, thúc đẩy sự vận động phát triển của CNTB, đồng thời làm cho các mâu thuẫn trong lòng CNTB ngày càng trở nên sâu sắc (giữa TB và Lao động, giữa GCTS và GCVS).</p>
    `,
    practiceHtml: `
      <ul>
        <li><b>Động lực &amp; mâu thuẫn hiện đại:</b> Động lực tối đa hóa lợi nhuận thúc đẩy các tập đoàn công nghệ liên tục đổi mới sáng tạo, nhưng đồng thời tạo ra các cuộc đình công đòi tăng lương, giảm giờ làm và khoảng cách thu nhập lớn.</li>
        <li><b>Tại Việt Nam:</b> Nhà nước khuyến khích doanh nghiệp làm giàu hợp pháp, tạo giá trị gia tăng cao, đồng thời hoàn thiện pháp luật lao động, công đoàn và bảo hiểm xã hội để hài hòa lợi ích giữa chủ doanh nghiệp và người lao động.</li>
      </ul>
    `
  },
  {
    id: "cau-14",
    title: "Câu 14: Phân tích thực chất tích luỹ tư bản và các nhân tố ảnh hưởng đến quy mô tích luỹ tư bản.",
    theoryHtml: `
      <p>Do quy luật GTTD chi phối → nhà tư bản ko chỉ muốn bảo tồn, mà phải làm cho GTTD ko ngừng tăng lên, họ phải thực hiện tái sản xuất mở rộng. → Để thực hiện tái sản xuất mở rộng thì nhà tư bản phải biến 1 phần GTTD thành tư bản phụ thêm. Sự chuyển hoá một phần GTTD thành tư bản phụ thêm để mở rộng SX đc gọi là <b>tích luỹ tư bản</b>.</p>
      <p><b>NGUỒN GỐC duy nhất của tích luỹ tư bản là GTTD.</b></p>
      <p><b>Bản chất</b> tích luỹ tư bản là quá trình tái sản xuất mở rộng TBCN thông qua việc ko ngừng chuyển hoá 1 phần GTTD thành tư bản để mua thêm sức lao động, nguyên, nhiên vật liệu, … Tức là nhà tư bản sẽ ko sử dụng hết GTTD đã bóc lột được cho mục đích tiêu dùng cá nhân mà biến nó thành tư bản phụ thêm để sản xuất ra nhiều hàng hoá hơn với nhiều GTTD hơn và trở nên giàu có hơn.</p>
      <ul>
        <li><b>Những nhân tố ảnh hưởng đến quy mô tích luỹ tư bản:</b>
          <ul>
            <li><b>Trình độ bóc lột GTTD</b> (M = m’ · V):
              <ul>
                <li>Để nâng cao trình độ bóc lột ngoài việc sử dụng các PPSX GTTD tuyệt đối, tương đối, nhà tư bản còn sử dụng các biện pháp khác như cắt xén tiền công, tăng ca kíp …</li>
              </ul>
            </li>
            <li><b>NSLĐ xã hội:</b>
              <ul>
                <li>NSLĐ XH tỉ lệ thuận với quy mô tích luỹ tư bản, vì NSLĐ XH tăng → làm cho giá trị TLSH giảm xuống, làm giảm giá trị SLĐ, giúp nhà tư bản thu đc nhiều GTTD hơn.</li>
              </ul>
            </li>
            <li><b>Sự chênh lệch giữa tư bản sử dụng và tư bản tiêu dùng.</b></li>
            <li><b>Đại lượng tư bản ứng trước</b> (M = m’ · V):
              <ul>
                <li>m’ ko đổi thì khối lượng GTTD M sẽ phụ thuộc vào tổng tư bản khả biến V. Khi tư bản khả biến thay đổi thì tư bản bất biến cũng phải thay đổi theo để phù hợp với quá trình sản xuất.</li>
                <li>Đại lượng tư bản ứng trước càng lớn thì quy mô sản xuất càng đc mở rộng theo chiều rộng và chiều sâu.</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    `,
    practiceHtml: `
      <ul>
        <li><b>Liên hệ doanh nghiệp Việt Nam:</b> Các tập đoàn lớn (như Hòa Phát, Thế Giới Di Động, Viettel) giữ lại phần lớn lợi nhuận sau thuế để tái đầu tư mở rộng nhà máy, hạ tầng viễn thông và thị trường nước ngoài thay vì chia hết cổ tức.</li>
        <li><b>Bài học kinh tế:</b> Tích lũy vốn gắn với nâng cao năng suất lao động và sử dụng hiệu quả tài sản cố định giúp doanh nghiệp mở rộng quy mô bền vững.</li>
      </ul>
    `
  },
  {
    id: "cau-15",
    title: "Câu 15: Phân tích ba giai đoạn tuần hoàn của tư bản.",
    theoryHtml: `
      <p>Tuần hoàn của tư bản là sự vận động của tư bản trải qua ba giai đoạn, mang ba hình thái, thực hiện 3 chức năng rồi trở về hình thái ban đầu với giá trị tăng lên.</p>
      <p>Tư bản công nghiệp trong quá trình tuần hoàn đều vận động theo công thức: <b>T - H … SX … H’ - T’</b></p>
      <p>Sự vận động này trải qua ba giai đoạn: hai giai đoạn lưu thông và một giai đoạn sản xuất.</p>
      <p><b>Ba giai đoạn tuần hoàn của tư bản:</b></p>
      <ol>
        <li><b>Giai đoạn lưu thông (thứ nhất):</b>
          <p>Nhà tư bản xuất hiện trên thị trường để mua hàng hoá, gồm TLSX và SLĐ. Quá trình lưu thông được biểu thị qua công thức:</p>
          <div class="formula-box">
            <div class="branch-diagram">
              <span><b>T &minus; H</b></span>
              <div class="branch-lines">
                <span>TLSX</span>
                <span>SLĐ</span>
              </div>
            </div>
          </div>
          <p>Trong giai đoạn này, tư bản tồn tại dưới hình thái <b>tư bản tiền tệ</b>, thực hiện chức năng mua TLSX và SLĐ. Sau khi mua xong, tư bản tiền tệ biến thành TBSX.</p>
        </li>
        <li><b>Giai đoạn sản xuất:</b>
          <p>Được biểu thị qua công thức:</p>
          <div class="formula-box">
            <div class="branch-diagram">
              <span><b>H</b></span>
              <div class="branch-lines">
                <span>TLSX</span>
                <span>SLĐ</span>
              </div>
              <span><b>&hellip; SX &hellip; H’</b></span>
            </div>
          </div>
          <p>Dấu <b>…</b> là chỉ quá trình lưu thông đang gián đoạn và quá trình sản xuất đang tiến hành.</p>
          <p>Trong giai đoạn này, tư bản tồn tại dưới hình thái <b>tư bản sản xuất</b>, có chức năng thực hiện sự kết hợp hai yếu tố TLSX và SLĐ để sản xuất ra hàng hoá mà trong giá trị của nó có GTTD.</p>
          <div class="callout-arrow">Trong các giai đoạn tuần hoàn của tư bản, <b>giai đoạn SX có ý nghĩa quyết định nhất</b>, vì nó gắn trực tiếp mục đích của nền sản xuất tư bản chủ nghĩa.</div>
          <p>Tuy vậy, giai đoạn lưu thông có vai trò rất quan trọng không thể thiếu để tạo ra GTTD cho nhà TB. Kết thúc giai đoạn này, tư bản sản xuất chuyển thành tư bản hàng hoá.</p>
        </li>
        <li><b>Giai đoạn lưu thông (thứ hai):</b>
          <p>Nhà tư bản trở lại thị trường với tư cách là người bán hàng hoá, hàng hoá của nhà tư bản đc chuyển hoá thành tiền. Quá trình lưu thông được biểu thị: <b>H’ - T’</b>.</p>
          <p>Hàng hoá đc tạo ra trong nền sản xuất TBCN mang hình thái <b>tư bản hàng hoá (H’)</b>, trong đó chứa đựng ko chỉ có giá trị tư bản ứng trước mà còn có GTTD.</p>
          <p>Trong giai đoạn này, tư bản hàng hoá có chức năng thực hiện giá trị hàng hoá trong đó có giá trị thặng dư hay chức năng chuyển hoá tư bản hàng hoá thành tư bản tiền tệ.</p>
          <p>Kết thúc giai đoạn này, tư bản hàng hoá chuyển thành tư bản tiền tệ. Đến đây mục đích của nhà tư bản đã được thực hiện, tư bản quay trở lại hình thái ban đầu trong tay chủ nó nhưng số lượng lớn hơn trước (<b>T’ &gt; T</b>).</p>
        </li>
      </ol>
    `,
    practiceHtml: `
      <ul>
        <li><b>Quản trị chuỗi cung ứng:</b> Doanh nghiệp phải đảm bảo cả 3 khâu thông suốt: mua nguyên liệu/nhân sự ổn định (GĐ 1), tối ưu dây chuyền sản xuất (GĐ 2), và đẩy mạnh bán hàng/logistics (GĐ 3).</li>
        <li><b>Rủi ro thực tế:</b> Khi dịch bệnh hoặc đứt gãy chuỗi cung ứng làm tắc nghẽn khâu mua nguyên liệu hay bán hàng (tồn kho cao), vòng tuần hoàn vốn bị nghẽn, doanh nghiệp dễ thiếu dòng tiền.</li>
      </ul>
    `
  },
  {
    id: "cau-16",
    title: "Câu 16: Thế nào là tư bản bất biến, tư bản khả biến, tư bản cố định, tư bản lưu động.",
    theoryHtml: `
      <details open>
        <summary>Tư bản bất biến (c)</summary>
        <p>Là bộ phận tư bản tồn tại dưới hình thức TLSX (kí hiệu: <b>c</b>). Tư bản bất biến bao gồm các loại máy móc, nhà xưởng, nguyên liệu, nhiên liệu, vật liệu… Trong quá trình SX, giá trị của tư bản bất biến không biến đổi, mà được lao động cụ thể của người công nhân bảo tồn và chuyển nguyên vẹn dần dần hoặc một lần vào sản phẩm mới.</p>
      </details>
      <details open>
        <summary>Tư bản khả biến (v)</summary>
        <p>Là một bộ phận tư bản dùng để mua hàng hoá SLĐ của người công nhân (kí hiệu là: <b>v</b>). Sau khi bán SLĐ cho nhà tư bản, người công nhân phải lao động trong các xí nghiệp TBCN. Trong suốt quá trình đó, bằng lao động trừu tượng của mình, người công nhân tạo ra giá trị mới ko những đủ bù đắp lại giá trị SLĐ do tư bản trả cho công nhân, mà còn có cả bộ phận GTTD cho nhà tư bản.</p>
      </details>
      <details open>
        <summary>Tư bản cố định</summary>
        <p>Là một bộ phận của tư bản sản xuất đồng thời là bộ phận chủ yếu của tư bản bất biến (máy móc, thiết bị, nhà xưởng …) tham gia toàn bộ vào quá trình sản xuất, nhưng giá trị của nó không chuyển hết 1 lần vào sản phẩm mà chuyển dần từng phần theo mức độ hao mòn của nó trong quá trình sản xuất.</p>
      </details>
      <details open>
        <summary>Tư bản lưu động</summary>
        <p>Là một bộ phận của tư bản sản xuất, gồm một phần tư bản bất biến (nguyên liệu, nhiên liệu, vật liệu phụ, …) và tư bản khả biến (sức lao động) khi tham gia vào quá trình sản xuất thì giá trị của nó được chuyển toàn bộ một lần vào sản phẩm mới.</p>
      </details>
    `,
    practiceHtml: `
      <ul>
        <li><b>Hao mòn hữu hình &amp; vô hình (Tư bản cố định):</b> Trong ngành công nghệ/sản xuất, máy móc nhanh bị lỗi thời (hao mòn vô hình), nên doanh nghiệp cần tính khấu hao hợp lý để sớm đổi mới thiết bị.</li>
        <li><b>Quản lý vốn lưu động:</b> Kiểm soát tốt tồn kho nguyên vật liệu và quỹ lương giúp tăng tốc độ chu chuyển vốn, giảm chi phí vay ngân hàng.</li>
      </ul>
    `
  },
  {
    id: "cau-17",
    title: "Câu 17: Phân tích sự hình thành tỷ suất lợi nhuận bình quân và giá cả sản xuất.",
    theoryHtml: `
      <p><b>W = c + v + m</b> → Chi phí lao động thực tế của xã hội để sản xuất ra hàng hoá.</p>
      <p>Đối với nhà tư bản, họ chỉ cần chi phí một lượng tư bản để mua tư liệu sản xuất (c) và mua sức lao động (v). Chi phí đó được gọi là chi phí sản xuất tư bản (k): <b>k = c + v</b>.</p>

      <details open>
        <summary>1. Lợi nhuận (p)</summary>
        <ul>
          <li>Giữa giá trị hàng hoá và chi phí sản xuất tư bản chủ nghĩa luôn luôn có một khoảng chênh lệch, cho nên sau khi bán hàng hoá (giá cả = giá trị), nhà tư bản ko những bù đắp đủ số tư bản đã ứng ra, mà còn thu đc một số tiền lời ngang bằng với giá trị thặng dư (m). Số tiền này được gọi là <b>lợi nhuận (p)</b>.</li>
          <li>Lợi nhuận là số tiền lời mà nhà tư bản thu được do có sự chênh lệch giữa giá trị hàng hoá và chi phí sản xuất TBCN.</li>
          <li>Khi GTTD chuyển hoá thành lợi nhuận thì công thức <b>W = k + m → W = k + p</b>.</li>
          <li>Lợi nhuận là hình thức biến tướng của GTTD, nó phản ánh sai lệch bản chất bóc lột của CNTB.</li>
        </ul>
      </details>

      <details open>
        <summary>2. Tỷ suất lợi nhuận (p’)</summary>
        <ul>
          <li>Tỷ suất lợi nhuận là tỷ lệ phần trăm giữa tổng số lợi nhuận với toàn bộ tư bản ứng ra để sản xuất. Kí hiệu <b>p’</b>:</li>
        </ul>
        <div class="formula-box">
          <span>p’ =</span>
          <span class="frac"><span class="num">p</span><span class="den">k</span></span>
          <span>· 100%</span>
          <span style="margin: 0 10px; font-style: italic;">hoặc</span>
          <span>p’ =</span>
          <span class="frac"><span class="num">p</span><span class="den">c + v</span></span>
          <span>· 100%</span>
        </div>
        <ul>
          <li>Lợi nhuận là hình thức chuyển hoá của giá trị thặng dư nên tỷ suất lợi nhuận cũng là sự chuyển hoá của tỷ suất giá trị thặng dư, vì vậy chúng có mối liên hệ chặt chẽ với nhau. <b>Nhưng giữa chúng có sự khác nhau cả về lượng và chất:</b>
            <ul>
              <li><b>Về mặt lượng:</b> tỷ suất lợi nhuận luôn nhỏ hơn tỷ suất GTTD vì:
                <div class="formula-box">
                  <span>p’ =</span>
                  <span class="frac"><span class="num">p</span><span class="den">k</span></span>
                  <span>· 100%</span>
                  <span style="margin: 0 10px; font-style: italic;">còn</span>
                  <span>m’ =</span>
                  <span class="frac"><span class="num">m</span><span class="den">v</span></span>
                  <span>· 100%</span>
                </div>
              </li>
              <li><b>Về mặt chất:</b> tỷ suất giá trị thặng dư phản ánh <b>trình độ bóc lột của nhà tư bản đối với công nhân làm thuê</b>. Còn tỷ suất lợi nhuận <b>chỉ nói lên mức doanh lợi của việc đầu tư tư bản</b>.</li>
            </ul>
          </li>
        </ul>
      </details>

      <details open>
        <summary>3. Sự hình thành tỷ suất lợi nhuận bình quân và giá cả sản xuất</summary>
        <ul>
          <li>Cạnh tranh giữa các ngành là cạnh tranh giữa các doanh nghiệp tư bản kinh doanh các ngành sản xuất khác nhau, nhằm mục đích tìm nơi đầu tư có lợi hơn.</li>
          <li>Biện pháp cạnh tranh: tự do di chuyển tư bản từ ngành này sang ngành khác, tức là tự phát phân phối tư bản (c và v) từ ngành có tỷ suất lợi nhuận thấp sang ngành có tỷ suất lợi nhuận cao.</li>
          <li>Kết quả → hình thành tỷ suất lợi nhuận bình quân, và giá trị hàng hoá chuyển thành giá cả sản xuất:
            <ul>
              <li><b>Tỷ suất lợi nhuận bình quân</b> là tỷ số tính theo phần trăm giữa tổng lợi nhuận và tổng số tư bản xã hội đã đầu tư vào các ngành của nền sản xuất tư bản chủ nghĩa:
                <div class="formula-box">
                  <span><span class="overline">p’</span> =</span>
                  <span class="frac"><span class="num">&Sigma;p</span><span class="den">&Sigma;k</span></span>
                  <span>· 100%</span>
                </div>
              </li>
              <li><b>Lợi nhuận bình quân</b> là số lợi nhuận bằng nhau của những tư bản bằng nhau, dù đầu tư vào những ngành khác nhau:
                <div class="formula-box">
                  <span><span class="overline">p</span> = <span class="overline">p’</span> · k</span>
                </div>
              </li>
              <li>Sự hình thành lợi nhuận bình quân đã làm cho quy luật GTTD, quy luật kinh tế cơ bản của CNTB, bị biến dạng đi.</li>
              <li>Sự hình thành tỷ suất lợi nhuận bình quân và lợi nhuận bình quân đã che giấu hơn nữa thực chất bóc lột của CNTB và ko làm chấm dứt quá trình cạnh tranh trong xã hội tư bản, trái lại cạnh tranh vẫn tiếp diễn.</li>
            </ul>
          </li>
          <li>Trong nền sản xuất TBCN, khi hình thành tỷ suất lợi nhuận bình quân thì giá trị hàng hoá chuyển hoá thành giá cả sản xuất. Giá cả sản xuất bằng chi phí sản xuất cộng với lợi nhuận bình quân:
            <div class="formula-box">
              <span><b>Giá cả sản xuất</b> = k + <span class="overline">p</span></span>
            </div>
          </li>
          <li>Điều kiện để biến giá trị thành giá cả sản xuất gồm có: đại công nghiệp cơ khí tư bản chủ nghĩa phát triển; sự liên hệ rộng rãi giữa các ngành sản xuất, quan hệ tín dụng phát triển, tư bản tự do di chuyển từ ngành này sang ngành khác.</li>
          <li>Trước đây khi chưa xuất hiện phạm trù giá cả sản xuất thì giá cả hàng hoá xoay quanh giá trị hàng hoá. Giờ đây, giá cả hàng hoá sẽ xoay quanh giá cả sản xuất.</li>
          <li>Xét về mặt lượng: ở mỗi ngành giá cả sản xuất và giá trị hàng hoá có thể ko bằng nhau, nhưng trong toàn xã hội thì tổng của chúng bằng nhau.</li>
        </ul>
      </details>
    `,
    practiceHtml: `
      <ul>
        <li><b>Dịch chuyển dòng vốn trên thị trường:</b> Khi một ngành (như năng lượng tái tạo, AI, bán lẻ hiện đại) có tỷ suất sinh lời (ROE/ROA) cao, dòng vốn đầu tư và cổ phiếu nhanh chóng đổ vào ngành đó cho đến khi lợi nhuận tiệm cận mức mặt bằng chung.</li>
        <li><b>Ý nghĩa quản trị:</b> Doanh nghiệp phải liên tục tối ưu chi phí (k) và nâng cao hiệu quả sử dụng vốn để giữ tỷ suất lợi nhuận cạnh tranh.</li>
      </ul>
    `
  },
  {
    id: "cau-18",
    title: "Câu 18: Trình bày bản chất và các hình thức địa tô TBCN.",
    theoryHtml: `
      <ul>
        <li><b>Địa tô TBCN</b> là bộ phận lợi nhuận siêu ngạch ngoài lợi nhuận bình quân của tư bản đầu tư trong nông nghiệp, do công nhân nông nghiệp tạo ra, mà nhà tư bản kinh doanh nông nghiệp thu được, nhưng phải nộp cho địa chủ với tư cách là kẻ sở hữu ruộng đất, ký hiệu là <b>R</b>.</li>
      </ul>

      <details open>
        <summary><span class="highlight-yellow">Địa tô TBCN ~ Địa tô phong kiến</span></summary>
        <ul>
          <li>T1, Đều là kết quả của quyền sở hữu ruộng đất được thực hiện về mặt kinh tế.</li>
          <li>T2, Đều là kết quả bóc lột người lao động.</li>
          <li><b>Về lượng:</b>
            <ul>
              <li>Địa tô phong kiến bao gồm toàn bộ sp thặng dư, đôi khi cả một phần sản phẩm tất yếu do nông dân tạo ra.</li>
              <li>Địa tô TBCN chỉ là một phần GTTD do công nhân NN tạo ra.</li>
            </ul>
          </li>
          <li><b>Về chất:</b>
            <ul>
              <li>Địa tô PK phản ánh mqh địa chủ trực tiếp bóc lột nông dân.</li>
              <li>Địa tô TBCN một mặt biểu hiện quan hệ giữa địa chủ và nhà tư bản trong việc chia nhau GTTD, mặt khác biểu hiện quan hệ bóc lột giữa địa chủ với lao động làm thuê trong nông nghiệp.</li>
            </ul>
          </li>
        </ul>
      </details>

      <details open>
        <summary>Các hình thức địa tô TBCN</summary>
        <ul>
          <li><b>Địa tô chênh lệch:</b> là phần lợi nhuận siêu ngạch ngoài lợi nhuận bình quân thu được trên ruộng đất có điều kiện sản xuất thuận lợi hơn, là phần chênh lệch giữa giá cả sản xuất chung, được quyết định bởi điều kiện sản xuất trên ruộng đất xấu nhất, với giá cả sản xuất riêng biệt, được quyết định trên ruộng đất tốt và trung bình, kí hiệu là <b>R<sub>cl</sub></b>.
            <p>Có 2 loại:</p>
            <ul>
              <li><b>Địa tô chênh lệch loại I</b> là loại địa tô thu được trên những ruộng đất có điều kiện tự nhiên thuận lợi. Chẳng hạn, có độ màu mỡ tự nhiên thuận lợi hoặc có vị trí địa lý thuận lợi.</li>
              <li><b>Địa tô chênh lệch loại II</b> là loại địa tô thu được gắn liền với thâm canh tăng năng suất, là kết quả của việc đầu tư thêm tư bản trên cùng một đơn vị diện tích mà năng suất của lần đầu tư thêm lớn hơn năng suất của lần đầu tư trước đó.</li>
            </ul>
          </li>
          <li><b>Địa tô tuyệt đối:</b> là địa tô thu được trên tất cả mọi loại ruộng đất (Trên thực tế dù cho thuê ruộng đất tốt hay xấu, ở xa hay gần thì địa chủ vẫn thu được địa tô, chính là địa tô tuyệt đối).</li>
          <li><b>Địa tô độc quyền:</b> là hình thức đặc biệt của địa tô TBCN. Địa tô độc quyền có thể tồn tại trong nông nghiệp, công nghiệp khai thác và ở các khu đất trong thành thị:
            <ul>
              <li>Có ở các khu đất có tính chất đặc biệt, cho phép trồng các loại cây đặc sản hay sản xuất các sản phẩm đặc biệt.</li>
              <li>Trong công nghiệp khai thác, vùng có kim loại, khoáng chất quý hiếm.</li>
              <li>Trong thành thị, có ở các khu đất có vị trí thuận lợi cho phép xây dựng các trung tâm công nghiệp, thương mại, dịch vụ … có khả năng thu được lợi nhuận cao.</li>
            </ul>
            <div class="callout-arrow">→ Nguồn gốc là lợi nhuận siêu ngạch do giá cả độc quyền của sản phẩm thu được trên đất đai ấy, mà nhà tư bản phải nộp cho địa chủ.</div>
          </li>
        </ul>
      </details>
    `,
    practiceHtml: `
      <ul>
        <li><b>Chính sách đất đai ở Việt Nam:</b> Đất đai thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu. Nhà nước thu tiền thuê đất, thuế sử dụng đất dựa trên vị trí và mục đích sử dụng (đất trung tâm đô thị có giá thuê cao hơn vùng ven — tương ứng địa tô chênh lệch I &amp; địa tô độc quyền).</li>
        <li><b>Nông nghiệp công nghệ cao:</b> Đầu tư nhà kính, tưới nhỏ giọt ở Đà Lạt giúp tăng năng suất trên cùng diện tích đất (gắn với cơ chế địa tô chênh lệch II).</li>
      </ul>
    `
  },
  {
    id: "cau-19",
    title: "Câu 19: Phân tích nguyên nhân ra đời và bản chất của chủ nghĩa tư bản độc quyền.",
    theoryHtml: `
      <details open>
        <summary>Nguyên nhân hình thành tư bản độc quyền</summary>
        <ul>
          <li>Do sự phát triển của LLSX dưới tác động của tiến bộ khoa học - kỹ thuật.</li>
          <li>Cạnh tranh tự do tác động mạnh đến tập trung sản xuất.</li>
          <li>Khủng hoảng kinh tế dẫn đến thúc đẩy quá trình tập trung sản xuất.</li>
          <li>Sự phát triển của hệ thống tín dụng TBCN trở thành đòn bẩy mạnh mẽ thúc đẩy tập trung sản xuất.</li>
        </ul>
        <div class="callout-arrow"><b>Tổ chức độc quyền</b> là liên minh giữa những nhà tư bản nắm phần lớn việc sản xuất và tiêu thụ một số loại hàng hoá nào đó, trên cơ sở đó quy định được giá cả độc quyền cao. Tổ chức độc quyền phổ biến và thống trị đời sống kinh tế, chính trị ở các nước TBCN, dẫn đến CNTB độc quyền ra đời.</div>
      </details>
    `,
    practiceHtml: `
      <ul>
        <li><b>Độc quyền công nghệ hiện đại:</b> Các tập đoàn Big Tech (Google, Apple, Microsoft, Meta, Nvidia) kiểm soát nền tảng tìm kiếm, hệ điều hành, chip AI nhờ lợi thế quy mô, vốn khổng lồ và M&amp;A.</li>
        <li><b>Liên hệ Việt Nam:</b> Kiểm soát độc quyền nhà nước ở các lĩnh vực thiết yếu (điện lực, quốc phòng) đi đôi với thúc đẩy cạnh tranh minh bạch và chống lạm dụng vị trí thống lĩnh thị trường.</li>
      </ul>
    `
  },
  {
    id: "cau-20",
    title: "Câu 20: Phân tích đặc điểm kinh tế cơ bản thứ nhất của CNTBĐQ.",
    theoryHtml: `
      <p><b>Tập trung sản xuất và các tổ chức độc quyền</b></p>
      <ol>
        <li><b>Tập trung sản xuất</b> là sự tăng thêm quy mô của sản xuất bằng cách kết hợp nhiều xí nghiệp nhỏ thành xí nghiệp lớn.
          <ul>
            <li>Thực chất của tập trung sản xuất là tập trung TLSX và SLĐ trong 1 xí nghiệp, nhằm đổi mới kỹ thuật, công nghệ, tăng quy mô và trình độ bóc lột lao động làm thuê.</li>
          </ul>
        </li>
        <li><b>Tổ chức độc quyền</b> là sự liên minh giữa những nhà tư bản lớn dưới những hình thức khác nhau để chi phối phần lớn việc sản xuất và tiêu thụ một hoặc một số loại hàng hoá, trên cơ sở đó quy định được giá cả độc quyền nhằm mục đích thu lợi nhuận độc quyền cao.
          <ul>
            <li>Khi mới bắt đầu quá trình độc quyền hoá, các tổ chức độc quyền hình thành theo <b>liên kết ngang</b>, nghĩa là mới liên kết những doanh nghiệp trong cùng một ngành, nhưng về sau mối quan hệ dây chuyền, các tổ chức độc quyền phát triển theo <b>liên kết dọc</b>, mở ra nhiều ngành khác nhau.</li>
          </ul>
        </li>
      </ol>
    `,
    practiceHtml: `
      <ul>
        <li><b>Liên kết ngang &amp; liên kết dọc ngày nay:</b> Các tập đoàn đa ngành (như Samsung, Amazon hay Vingroup tại Việt Nam) không chỉ mở rộng cùng lĩnh vực mà còn xây dựng hệ sinh thái khép kín từ sản xuất, logistics, tài chính đến bán lẻ.</li>
        <li><b>Ý nghĩa đối với doanh nghiệp Việt Nam:</b> Các doanh nghiệp vừa và nhỏ cần liên kết chuỗi giá trị hoặc tham gia hợp tác xã kiểu mới để tăng sức cạnh tranh trước các tập đoàn đa quốc gia.</li>
      </ul>
    `
  }
];
