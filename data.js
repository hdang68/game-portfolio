window.PORTFOLIO_DATA = {
  catan: {
    media: [
      {
        src: './assets/gifs/catan-demo.gif',
        thumb: './assets/screenshots/catan-board.png',
        label: 'GIF Gameplay',
        badge: 'GIF Thực tế',
        isGif: true,
        caption: 'Tạo phòng, đặt khu định cư khởi đầu, tung xúc xắc, nhận thẻ tài nguyên bay về tay và phóng to thu nhỏ bàn cờ SVG.'
      },
      {
        src: './assets/screenshots/catan-board.png',
        thumb: './assets/screenshots/catan-board.png',
        label: 'Bàn cờ Classic',
        badge: 'Ảnh chụp',
        caption: 'Bàn cờ lục giác dựng bằng SVG thuần với đỉnh xây dựng hợp lệ, khay công trình, lịch sử nước đi và thanh giao dịch trực quan.'
      },
      {
        src: './assets/screenshots/catan-lobby.png',
        thumb: './assets/screenshots/catan-lobby.png',
        label: 'Sảnh chờ',
        badge: 'Ảnh chụp',
        caption: 'Sảnh lập phòng dùng chung mã phòng 5 ký tự, cho phép chủ phòng tùy biến chế độ chơi và ngưỡng điểm thắng trước khi bắt đầu.'
      },
      {
        src: './assets/screenshots/catan-monopoly.png',
        thumb: './assets/screenshots/catan-monopoly.png',
        label: 'Chế độ Tỷ phú',
        badge: 'Ảnh chụp',
        caption: 'Bản đồ Monopoly tách riêng bộ máy luật: di chuyển 2 xúc xắc, đấu giá ô đất, thu tiền thuê và cân đối tiền mặt khi thế chấp.'
      }
    ],
    modes: {
      classic: {
        title: 'Classic — Cân bằng khan hiếm & Áp lực 7 lá',
        problem:
          'Board game kinh điển dễ rơi vào bế tắc nếu người chơi ôm chặt tài nguyên chờ xây Thành phố, hoặc bị mất lợi thế ngay từ bước đặt 2 khu định cư đầu tiên.',
        mechanism:
          'Áp dụng quy tắc đảo chiều lượt đặt khởi đầu (1-2-3-4 rồi 4-3-2-1), quy định khoảng cách 2 cạnh không cho xây sát nhà, ép xả nửa bài khi đổ số 7 nếu giữ trên 7 lá và kích hoạt Tên cướp chặn ô đất sinh lời cao nhất.',
        tradeoff:
          'Tích trữ nhiều bài giúp xây công trình lớn nhưng đối diện rủi ro mất một nửa khi ai đó đổ 7; dồn đường dài lấy thưởng 2 điểm Con đường dài nhất (tính bằng tìm kiếm đồ thị DFS có xét điểm cắt khi đối thủ xây nhà chen giữa) dễ hụt tài nguyên nâng cấp Thành phố.',
        rules: [
          { label: 'Chặn đầu cơ bài', desc: 'Quá 7 lá khi gặp Tên cướp bắt buộc bỏ tròn xuống một nửa, giữ nhịp tiêu dùng tài nguyên liên tục.' },
          { label: 'Cảng 3:1 và 2:1', desc: 'Mở lối thoát cho ô đất lệch tài nguyên bằng đánh đổi vị trí ven biển thay vì mở rộng vào trung tâm.' },
          { label: 'Thưởng đường & quân', desc: 'Tạo hai mũi tranh chấp điểm ẩn (tối thiểu 5 đường liên tiếp / 3 thẻ Hiệp sĩ) để lật kèo cuối trận.' }
        ]
      },
      seafarers: {
        title: 'Seafarers — Mở rộng biển đảo & Đường thủy đóng',
        problem:
          'Bản đồ lục địa đơn khiến vị trí xuất phát ban đầu quyết định gần như toàn bộ hướng phát triển và làm thừa Gỗ + Cừu ở giữa trận.',
        mechanism:
          'Bổ sung ô Biển, mỏ Vàng cho phép chọn bất kỳ tài nguyên nào khi ra số, cơ chế đóng Tàu thủy (tốn Gỗ + Cừu) nối các hòn đảo và quy định tách biệt mạng Đường bộ với tuyến Tàu thủy trừ khi gặp cảng/khu định cư ven bờ.',
        tradeoff:
          'Mở đường biển sớm tốn nhịp phát triển nội địa để đổi lấy quyền chiếm mỏ Vàng trước đối thủ; Cướp biển chặn chuyển tàu trên biển giống như Tên cướp trên đất liền và rút 1 lá của chủ tàu đứng cạnh.',
        rules: [
          { label: 'Mỏ Vàng tự chọn', desc: 'Tạo mục tiêu tranh chấp giá trị cao ngoài đảo xa thay cho các ô tài nguyên cố định gần tâm.' },
          { label: 'Di dời tuyến tàu mở', desc: 'Cho phép dời tàu cuối tuyến chưa bị khóa bởi nhà ở hai đầu, giảm rủi ro cụt đường khi thám hiểm.' },
          { label: 'Ngăn nối thẳng bộ–thủy', desc: 'Kiểm tra ranh giới chuyển tiếp tại giao điểm ven bờ để giữ đúng giá trị chiến thuật của khu định cư bờ biển.' }
        ]
      },
      monopoly: {
        title: 'Monopoly — Tái cấu trúc kinh tế đấu giá & thế chấp',
        problem:
          'Nếu chỉ giữ bước đi theo xúc xắc, nhịp ván đấu dễ trở thành cuộc chạy đua may rủi mà người đi sau không còn cơ hội thương lượng.',
        mechanism:
          'Tích hợp hai màn chơi cùng một hạ tầng phòng: tung xúc xắc có phạt vào Tù nếu đổ trùng 3 lần liên tiếp, bắt buộc đấu giá công khai khi người dẫm ô đất từ chối mua, cùng hệ thống xây Nhà / Khách sạn đồng đều theo nhóm màu.',
        tradeoff:
          'Mua hết đất sớm dễ cạn tiền mặt để trả tiền thuê hoặc chịu lỗ 10% lãi suất chuộc khi buộc phải thế chấp; trong khi giữ tiền mặt lại nhường quyền sở hữu lô màu chiến lược qua phiên đấu giá.',
        rules: [
          { label: 'Đấu giá bắt buộc', desc: 'Mọi ô đất bị bỏ qua đều mở đấu giá công khai, giữ dòng tiền lưu thông ngay cả khi xúc xắc rơi ô xấu.' },
          { label: 'Xây dựng đồng đều', desc: 'Bắt buộc rải đều số lượng nhà giữa các ô cùng màu trước khi nâng cấp lên Khách sạn.' },
          { label: 'Thế chấp & phá sản', desc: 'Đất đang thế chấp ngừng thu tiền thuê, buộc người chơi tính toán thanh khoản qua từng lượt.' }
        ]
      }
    },
    architecture: [
      {
        title: 'Quyền quyết định ở máy chủ',
        detail: 'Mọi hành động tung xúc xắc, kiểm tra vị trí đặt nhà, tính Đường dài nhất và đổi bài qua cảng đều do lớp luật máy chủ (src/game/*, src/monopoly/*) kiểm tra trước khi phát trạng thái mới qua Socket.IO.'
      },
      {
        title: 'Ẩn thông tin nhạy cảm (Zero-Leak)',
        detail: 'Trước khi gửi JSON trạng thái xuống từng trình duyệt, hàm getPlayerView() lọc bỏ tay bài tài nguyên và thẻ phát triển úp của đối thủ, chỉ giữ lại tổng số lá công khai để chống soi qua công cụ nhà phát triển.'
      },
      {
        title: 'Kiểm thử luật tự động',
        detail: '67 ca kiểm thử chạy bằng node:test xác nhận toàn bộ biên luật khó: cắt đứt Đường dài nhất bằng nhà đối thủ, di dời tàu thủy hợp lệ ở Seafarers, bỏ nửa bài khi ra số 7 và thanh khoản thế chấp Monopoly.'
      }
    ]
  },

  featuredMods: [
    {
      id: 'survivalextend',
      name: 'SurvivalExtend',
      icon: './assets/icons/survivalextend.png',
      tagline: 'Hệ thống sinh tồn đa biến cho Minecraft 1.21.1',
      tags: ['Sinh tồn', 'Cân bằng hệ thống', 'Minecraft 1.21.1'],
      repoUrl: 'https://github.com/hdang68/SurvivalExtend',
      defaultMedia: {
        src: './assets/gifs/survivalextend-demo.gif',
        label: 'Xem GIF',
        badge: 'GIF Gameplay',
        caption: 'Chu kỳ 4 mùa chuyển lá & tuyết rơi, thanh HUD nhiệt độ – độ khát – dinh dưỡng, và bàn ăn 3D đặt đĩa thức ăn.'
      },
      screenshots: [
        {
          src: './assets/screenshots/survival-seasons-autumn.png',
          label: 'Mùa thu',
          caption: 'Hệ 4 mùa tác động thẳng vào tốc độ sinh trưởng cây trồng và màu tán lá theo từng giai đoạn trong năm.'
        },
        {
          src: './assets/screenshots/survival-winter-freeze.png',
          label: 'Mùa đông',
          caption: 'Không khí lạnh dần khiến người chơi buộc phải giữ ấm bằng lửa, quần áo phù hợp hoặc bộ điều hòa khí hậu cục bộ.'
        },
        {
          src: './assets/screenshots/survival-nutrition-hud.png',
          label: 'HUD & Nước',
          caption: 'Cụm chỉ số sinh tồn bổ sung thân nhiệt, độ khát (phân biệt nước bẩn/sạch) và biểu tượng mặt trời cảnh báo nhiệt.'
        },
        {
          src: './assets/screenshots/survival-table-food.png',
          label: 'Bàn ăn 3D',
          caption: 'Dọn thức ăn lên đĩa theo cơ chế bữa ăn đa dạng: lặp mãi một món khiến chỉ số dinh dưỡng và hồi phục giảm mạnh.'
        }
      ],
      designRows: [
        {
          k: 'Vấn đề',
          v: 'Sinh tồn vanilla nhanh mất áp lực vì người chơi chỉ ăn đúng 1 món thịt nướng suốt cả game, thời tiết không ảnh hưởng tới trồng trọt hay trang bị.'
        },
        {
          k: 'Cơ chế',
          v: 'Liên kết 4 biến số sinh tồn: chu kỳ 4 mùa quyết định năng suất mùa vụ; nước uống tách 3 cấp độ sạch/nhiễm bẩn; mất ngủ chia 4 tầng debuff theo thời gian thức trắng; và bàn ăn phân tích đa dạng nhóm chất.'
        },
        {
          k: 'Đánh đổi',
          v: 'Giáp sắt hoặc Netherite giữ ấm mùa đông tốt nhưng làm thân nhiệt tăng vọt khi đi sa mạc hoặc mùa hè; nhai lặp 1 loại thức ăn giảm dần hiệu quả hồi phục, buộc người chơi đa dạng nguyên liệu theo mùa.'
        }
      ],
      modal: {
        subtitle: 'Thiết kế cân bằng đa biến & Kiến trúc mô-đun (Minecraft 1.21.1 Fabric)',
        highlights: [
          'Chu kỳ mùa (SeasonManager) không chỉ đổi màu lá mà còn khóa hoặc làm chậm tăng trưởng cây trồng trái mùa.',
          'Thân nhiệt & Bộ điều khiển khí hậu (ClimateControllerBlock) tạo vùng ổn định nhiệt nhân tạo trong căn cứ nhưng tiêu tốn nhiên liệu vận hành.',
          'Chất lượng nước (WaterQualityHelper) chia nước lấy từ sông/hồ, nước lọc thô và nước đun sôi/tinh khiết với tỷ lệ gây ngộ độc khát khác nhau.',
          'Hệ thống Dinh dưỡng (FoodNutritionManager & NutritionComponentImpl) lưu lịch sử bữa ăn gần đây, phạt giảm độ hồi đói nếu ăn đơn điệu và thưởng hiệu ứng khi đủ nhóm chất trên đĩa ăn 3D (Plate).'
        ],
        details: [
          'Giấc ngủ & Mất ngủ 4 tầng (InsomniaManager): Càng thức lâu không ngủ hoặc bỏ qua nhịp nghỉ đêm, nhân vật càng nhận mức suy giảm tốc độ đào, tầm nhìn và khả năng chiến đấu theo từng nấc thay vì chỉ đợi Phantom xuất hiện.',
          'Cân bằng trang bị giữa giáp & khí hậu: Buộc người chơi chuẩn bị bộ đồ dự phòng cho từng vùng sinh thái thay vì mặc cố định một bộ giáp mạnh nhất cho mọi chuyến đi.',
          'Giảm nhiễu giao diện: Cụm HUD thân nhiệt – độ khát – chỉ báo mùa đặt gọn trên hotbar và tự hòa vào nền khi chỉ số ở vùng an toàn.'
        ]
      }
    },
    {
      id: 'villagermod',
      name: 'VillagerVjp',
      icon: './assets/icons/villagermod.png',
      tagline: 'Kinh tế uy tín -100..+100, AI Hiệp sĩ & Thoại ngữ cảnh',
      tags: ['Kinh tế NPC', 'Hành vi AI', 'Minecraft 1.21.1'],
      repoUrl: 'https://github.com/hdang68/VillagerVjp',
      defaultMedia: {
        src: './assets/gifs/villagermod-demo.gif',
        label: 'Xem GIF',
        badge: 'GIF Gameplay',
        caption: 'Hiệp sĩ tuần tra làng, thoại nổi theo ngữ cảnh của dân làng, thanh đo thiện cảm khi giao dịch và bình thuốc dung tích lớn.'
      },
      screenshots: [
        {
          src: './assets/screenshots/villager-knight-village.png',
          label: 'Hiệp sĩ tuần tra',
          caption: 'Dân làng đạt điều kiện có thể chuyển nghề Hiệp sĩ cầm thương bảo vệ làng, thậm chí cưỡi ngựa đánh chặn quái ban đêm.'
        },
        {
          src: './assets/screenshots/villager-dialogue.png',
          label: 'Thoại ngữ cảnh',
          caption: 'Hệ thoại nổi theo 3 trục: Tình huống thực tế (gặp quái/trời mưa/giao dịch) × Thiện cảm × Tính cách riêng của từng dân làng.'
        },
        {
          src: './assets/screenshots/villager-trade-affinity.png',
          label: 'Thang uy tín',
          caption: 'Màn hình giao dịch hiển thị trực quan mức độ uy tín từ -100 đến +100 để người chơi biết lý do giá bị tăng hay giảm.'
        },
        {
          src: './assets/screenshots/villager-flasks.png',
          label: 'Bình pha chế',
          caption: 'Bình thuốc cỡ lớn và máy pha trộn cho phép kéo dài thời gian hiệu ứng buff nhưng phải chấp nhận đánh đổi sức mạnh tức thời.'
        }
      ],
      designRows: [
        {
          k: 'Vấn đề',
          v: 'Trong Minecraft gốc, người chơi dễ lợi dụng vòng lặp biến dân làng thành zombie rồi chữa trị nhiều lần để ép mọi giao dịch xuống giá sàn 1 ngọc lục bảo.'
        },
        {
          k: 'Cơ chế',
          v: 'Xây thang uy tín từ -100 đến +100 gắn với hành vi bảo vệ làng, giao dịch công bằng và tặng quà; đồng thời mở rộng nghề Hiệp sĩ chiến đấu và hệ thoại phản ứng tự động theo tình huống.'
        },
        {
          k: 'Đánh đổi',
          v: 'Chặn đứng việc cày uy tín vô hạn bằng khóa trần chiết khấu ở ngưỡng +50 để giữ giá trị kinh tế cuối game; máy pha trộn thuốc đổi thời lượng kéo dài và nhiều lần uống lấy việc hạ 1 cấp hiệu ứng tức thời.'
        }
      ],
      modal: {
        subtitle: 'Cân bằng kinh tế chống lạm dụng & Hành vi NPC (Minecraft 1.21.1)',
        highlights: [
          'Quản lý uy tín (AffinityManager): Theo dõi điểm thiện cảm trong dải -100..+100 nhưng khóa trần hiệu lực giảm giá ở +50 để tránh phá vỡ vòng lặp kiếm tài nguyên.',
          'Hệ thoại 3 chiều (DialogueManager): Chọn lời thoại theo Tình huống (hoảng loạn trốn quái, chào hỏi thân mật, phản ứng giá cao) × Mức thiện cảm × Tính cách sinh ngẫu nhiên.',
          'Nghề Hiệp sĩ (villagermod:knight) dùng Thương (villagervjp:lance) và tự động phối hợp phòng ngự khi làng bị tấn công thay vì chỉ trông chờ vào Iron Golem.',
          'Bình thuốc lớn & Máy pha chế (PotionMixer & villagervjp:large_flask): Ép người chơi chọn giữa buff bùng nổ ngắn hạn hay dự trữ bền bỉ cho chuyến thám hiểm dài.'
        ],
        details: [
          'Chống ép giá (Anti-Exploit): Khắc phục lỗ hổng farm chữa trị lặp lại khiến nghề nghiệp dân làng mất hoàn toàn chi phí cơ hội.',
          'Phản hồi trạng thái tức thì: Dân làng khi gặp nguy hiểm phát thoại cảnh báo đóng cửa và tìm chỗ nấp, tạo cảm giác ngôi làng thực sự phản ứng với người chơi.'
        ]
      }
    }
  ],

  otherMods: [
    {
      id: 'birdy',
      name: 'Birdy',
      icon: './assets/icons/birdy.png',
      tag: 'Sinh thái AI',
      gif: './assets/gifs/birdy-demo.gif',
      repoUrl: 'https://github.com/hdang68/Birdy',
      summary:
        'Làm hệ sinh thái đầm lầy và thảo nguyên nguy hiểm có chủ đích: Cá sấu chia khung va chạm 2 phần thân để đớp và kéo trốn dưới nước, kèm chim săn mồi và đất canh tác giàu dinh dưỡng.',
      screenshots: [
        {
          src: './assets/screenshots/birdy-crocodile-swamp.png',
          label: 'Cá sấu đầm lầy',
          caption: 'Cá sấu kích thước lớn tuần tra vùng ngập nước với vùng đòn đánh tách biệt giữa phần đầu và thân đuôi.'
        },
        {
          src: './assets/screenshots/birdy-custom-cattle.png',
          label: 'Bầy đàn & Đất tốt',
          caption: 'Các loài gia súc hoang dã và khối đất màu mỡ (RichFarmlandBlock) liên kết chuỗi thức ăn tự nhiên trong quần xã.'
        }
      ],
      modal: {
        subtitle: 'AI sinh thái & Đa phần thân thực thể (Minecraft 1.21.1)',
        highlights: [
          'Gói đồng bộ thoát hiểm Cá sấu (CrocodileEscapePayload) giúp xử lý tình huống giằng co hoặc thoát khỏi cú đớp dưới nước mượt giữa client và server.',
          'Thực thể đa phần thân đòi hỏi người chơi chọn góc tiếp cận thay vì đứng yên chém thẳng vào hộp va chạm vuông như mob truyền thống.',
          'Đất canh tác màu mỡ (RichFarmlandBlock) khuyến khích định cư gần hệ sinh thái sông nước có rủi ro cao thay vì chỉ tìm vùng đồng bằng an toàn.'
        ],
        details: [
          'Bổ sung đại bàng và động vật bản địa lấp đầy tầng không gian trên mặt nước và vùng đầm lầy vốn khá trống trải ở bản gốc.'
        ]
      }
    },
    {
      id: 'ready4war',
      name: 'Ready4War',
      icon: './assets/icons/ready4war.png',
      tag: 'Vật lý & Phương tiện',
      gif: './assets/gifs/ready4war-demo.gif',
      repoUrl: 'https://github.com/hdang68/Ready4War',
      summary:
        'Thiết kế phương tiện hậu cần và công thành đa chỗ ngồi: xe ngựa đôi đồng bộ kéo–đẩy cùng tàu buồm trang bị đại bác đánh tầm xa có tính độ giật và trọng lượng.',
      screenshots: [
        {
          src: './assets/screenshots/ready4war-carriage-horses.png',
          label: 'Xe ngựa & Pháo',
          caption: 'Cỗ xe ngựa kéo đôi đứng cạnh bệ pháo công thành và vật cản gỗ phòng ngự trước cổng thành.'
        },
        {
          src: './assets/screenshots/ready4war-sailboat.png',
          label: 'Thuyền buồm chiến',
          caption: 'Tàu buồm vượt biển có khả năng chuyển chở hàng và giữ ổn định độ nổi trên mặt nước.'
        }
      ],
      modal: {
        subtitle: 'Xe kéo khớp đôi & Tương thích vật lý khối (Minecraft 1.21.1)',
        highlights: [
          'Thuật toán khớp nối xe ngựa (CarriagePhysics): Mô phỏng hướng quay càng xe theo vị trí hai con ngựa kéo để giữ cảm giác lái đầm thay vì xoay tâm cứng.',
          'Tương thích Valkyrien Skies (ValkyrienSkiesCompat): Cho phép hệ vũ khí công thành và phương tiện phối hợp được trên các khối kiến trúc di động.',
          'Pháo công thành dùng đạn riêng (cannon_ball) tạo nhịp nạp – ngắm – khai hỏa chậm nhưng uy lực, đối trọng với cung tên bắn nhanh.'
        ],
        details: [
          'Giải bài toán vận chuyển khối lượng lớn qua địa hình dài và phá công trình phòng thủ trong chế độ chơi nhiều người.'
        ]
      }
    },
    {
      id: 'guardian',
      name: 'GuardianOfTheWorld',
      icon: './assets/icons/guardian.png',
      tag: 'Thú cưỡi & Boss',
      gif: './assets/gifs/guardian-demo.gif',
      repoUrl: 'https://github.com/hdang68/GuardianOfTheWorld',
      summary:
        'Bổ sung quái thú giữ nhịp khám phá cao cấp: Griffin bay lượn tiêu tốn thể lực khi bổ nhào, trùm Nhân mã giao chiến tầm trung và Người sói chỉ kích hoạt toàn sức mạnh vào đêm trăng tròn.',
      screenshots: [
        {
          src: './assets/screenshots/guardian-griffin.png',
          label: 'Griffin & Nhân mã',
          caption: 'Bộ ba sinh vật huyền thoại gồm Griffin có cánh, trùm Nhân mã thiết giáp và đại bàng núi.'
        },
        {
          src: './assets/screenshots/guardian-werewolf.png',
          label: 'Đêm Trăng tròn',
          caption: 'Người sói thay đổi hình thái và chỉ số truy đuổi dựa theo chu kỳ pha mặt trăng trong thế giới.'
        }
      ],
      modal: {
        subtitle: 'Cân bằng thú cưỡi bay & Chu kỳ Trăng tròn (Minecraft 1.21.1)',
        highlights: [
          'Cân bằng di chuyển trên không của Griffin bằng thanh thể lực lướt/bổ nhào, ngăn tình trạng bay vô hạn làm mất hết giá trị đường bộ.',
          'Gắn biến hình Người sói với chu kỳ pha mặt trăng thực tế, tạo các đêm có nguy cơ đột biến thay vì độ khó bằng phẳng mỗi ngày.',
          'Trùm Nhân mã ép người chơi giữ cự ly an toàn giữa lao húc tầm gần và né đòn di chuyển nhanh.'
        ],
        details: [
          'Thiết kế nhịp phần thưởng rủi ro cao (High Risk – High Reward): vượt ải trùm mở khóa phương tiện cơ động cao mà vẫn giữ giới hạn năng lượng.'
        ]
      }
    },
    {
      id: 'bloodmoon',
      name: 'BloodMoon',
      icon: './assets/icons/bloodmoon.png',
      tag: 'Độ khó ban đêm',
      gif: './assets/gifs/bloodmoon-demo.gif',
      repoUrl: 'https://github.com/hdang68/BloodMoon',
      summary:
        'Biến đêm ngẫu nhiên thành thảm họa thực sự: bầu trời nhuộm đỏ, vô hiệu hóa giường ngủ và thả bầy Ghoul cùng Zombie tinh anh biết phá block công trình để đột nhập nhà gỗ.',
      screenshots: [
        {
          src: './assets/screenshots/bloodmoon-horde.png',
          label: 'Đêm Trăng Máu',
          caption: 'Bầu trời đỏ rực đặc trưng cùng đám quái tinh anh biến dạng có khả năng tập kích căn cứ trú ẩn.'
        },
        {
          src: './assets/screenshots/bloodmoon-handbook.png',
          label: 'Sổ tay Quái vật',
          caption: 'Sổ tay dựng mô hình 3D trực tiếp từng loại quái vật kèm mô tả điểm yếu để người chơi lên kế hoạch gia cố tường thành.'
        }
      ],
      modal: {
        subtitle: 'Sự kiện thảm họa & Chống ngủ trốn đêm (Minecraft 1.21.1)',
        highlights: [
          'Chặn tua nhanh đêm bằng giường ngủ trong thời gian Trăng Máu, buộc người chơi thực sự đối mặt với đợt công kích thay vì nhấn nút bỏ qua.',
          'AI phá block công trình chọn lọc khiến tường đất hay cửa gỗ mỏng trở nên vô dụng, ép nâng cấp vật liệu phòng thủ (đá, rào chắn, bẫy).',
          'Sổ tay Quái vật dựng mô hình 3D thời gian thực giúp người chơi nghiên cứu đòn đánh trước khi chạm trán ngoài thực địa.'
        ],
        details: [
          'Khắc phục điểm yếu lớn nhất của ban đêm trong Minecraft gốc là "cắm 4 bức tường gỗ hoặc đặt giường là an toàn tuyệt đối".'
        ]
      }
    }
  ]
};
