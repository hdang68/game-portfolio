window.PORTFOLIO_DATA = {
  catan: {
    name: 'Catan Online',
    icon: './assets/screenshots/catan-board.png',
    repoUrl: 'https://github.com/hdang68/CantanByHdang',
    media: [
      {
        src: './assets/gifs/catan-demo.gif',
        thumb: './assets/screenshots/catan-board.png',
        label: 'Xem GIF',
        badge: 'GIF Thực tế',
        isGif: true,
        caption: 'Lập phòng 5 ký tự, đặt nhà ban đầu, tung xúc xắc, nhận thẻ tài nguyên bay về tay và kéo thả bàn cờ SVG.'
      },
      {
        src: './assets/screenshots/catan-board.png',
        thumb: './assets/screenshots/catan-board.png',
        label: 'Bàn cờ Classic',
        badge: 'Ảnh chụp',
        caption: 'Bàn cờ lục giác tự dựng bằng SVG, hiện sẵn đỉnh xây dựng hợp lệ, lịch sử lượt và khung đổi bài.'
      },
      {
        src: './assets/screenshots/catan-lobby.png',
        thumb: './assets/screenshots/catan-lobby.png',
        label: 'Sảnh chờ',
        badge: 'Ảnh chụp',
        caption: 'Sảnh lập phòng dùng chung mã 5 ký tự cho cả Classic, Seafarers và Monopoly.'
      },
      {
        src: './assets/screenshots/catan-monopoly.png',
        thumb: './assets/screenshots/catan-monopoly.png',
        label: 'Chế độ Tỷ phú',
        badge: 'Ảnh chụp',
        caption: 'Màn Monopoly 40 ô chạy chung hạ tầng phòng nhưng tách riêng luật tung đôi, đấu giá, xây nhà đều màu và thế chấp.'
      }
    ],
    modes: {
      classic: {
        title: 'Classic — Chống ôm bài bằng mốc 7 lá & Cạnh tranh điểm ẩn',
        points: [
          'Hai lượt đặt nhà đầu đi theo thứ tự 1-2-3-4 rồi đảo chiều 4-3-2-1 để người cuối vẫn chọn được hai giao điểm giàu tài nguyên liên tiếp.',
          'Giữ trên 7 thẻ khi ra số 7 buộc phải bỏ đi một nửa (làm tròn xuống), tạo áp lực tiêu tài nguyên thay vì ôm bài chờ nâng cấp.',
          'Đường dài nhất (từ 5 cạnh trở lên, +2 điểm) sẽ tự bị cắt đôi nếu đối thủ xây nhà chen vào đúng đỉnh nằm giữa tuyến đường.'
        ],
        rules: [
          { label: 'Mốc xả bài số 7', desc: 'Cầm > 7 thẻ phải chọn bỏ ⌊tổng/2⌋ thẻ; người rớt mạng được máy tự xả để không treo lượt.' },
          { label: 'Cảng 3:1 và 2:1', desc: 'Cứu các ô xuất phát thiếu Gạch hoặc Lúa bằng cách đánh đổi vị trí ra ven biển.' },
          { label: 'Hai mũi +2 điểm', desc: 'Đường dài nhất (≥ 5 cạnh) và Quân mạnh nhất (≥ 3 Hiệp sĩ) giúp lật thế trận cuối ván.' }
        ]
      },
      seafarers: {
        title: 'Seafarers — Giảm thừa Gỗ/Cừu & Tranh chấp đảo Vàng',
        points: [
          'Mở rộng bản đồ 4 kịch bản có ô Biển ngăn cách đảo; thêm mỏ Vàng cho phép chọn tự do 1 tài nguyên bất kỳ mỗi khi trúng số.',
          'Đóng Tàu thủy tốn 1 Gỗ + 1 Cừu để tiêu thụ hai tài nguyên thường bị ứ ở giữa trận; tàu cuối tuyến chưa khóa hai đầu được dời 1 lần mỗi lượt.',
          'Không cho tính nối thẳng Đường bộ sang Tàu thủy trừ khi ở giao điểm bờ biển có nhà/thành phố của chính người chơi.'
        ],
        rules: [
          { label: 'Chặn nối thẳng bộ–thủy', desc: 'Giữ giá trị chiến thuật của các cảng và khu định cư ven bờ khi tính đường dài nhất.' },
          { label: 'Thưởng đảo lạ (+VP)', desc: 'Điền đủ thuyền tới đảo mới ngoài bản đồ gốc thưởng thẳng điểm chiến thắng theo kịch bản.' },
          { label: 'Cướp biển', desc: 'Đặt vào ô Biển để chặn đóng/dời tàu quanh ô đó và rút 1 lá bài từ chủ tàu kề cạnh.' }
        ]
      },
      monopoly: {
        title: 'Monopoly — Đấu giá bắt buộc & Cân đối thanh khoản',
        points: [
          'Khởi điểm $1.500 mỗi người; tung ra số đôi 3 lần liên tiếp trong cùng lượt bị đưa thẳng vào Tù để chặn chuỗi đi vô hạn.',
          'Nếu người dẫm lên ô đất trống từ chối mua giá gốc, hệ thống tự chuyển sang pha Đấu giá mở cho cả bàn tranh mua.',
          'Xây Nhà phải rải đều từng cấp trên cùng nhóm màu trước khi nâng Khách sạn; ô thế chấp ngừng thu tiền thuê và tốn thêm 10% lãi khi chuộc lại.'
        ],
        rules: [
          { label: 'Đấu giá bắt buộc', desc: 'Ngăn tình trạng ván đấu bị chùng lại khi người tung xúc xắc liên tục bỏ qua đất xấu.' },
          { label: 'Chuộc thế chấp +10%', desc: 'Thế chấp nhận 50% giá đất, nhưng lúc chuộc lại phải trả giá gốc thế chấp × 1.1.' },
          { label: 'Thanh lý vỡ nợ', desc: 'Không đủ tiền mặt trả thuê sẽ vào pha Nợ để bán nhà (hoàn 50% giá xây) trước khi phá sản.' }
        ]
      }
    },
    architecture: [
      {
        title: 'Luật chạy phía máy chủ',
        detail: 'Tung xúc xắc, kiểm tra khoảng cách xây nhà 2 cạnh, cắt đường dài nhất hay đấu giá đều được máy chủ kiểm tra trước khi đồng bộ.'
      },
      {
        title: 'Ẩn tuyệt đối bài đối thủ',
        detail: 'Gói dữ liệu gửi xuống trình duyệt chỉ giữ tổng số thẻ trên tay đối thủ, lọc sạch tên tài nguyên và thẻ phát triển úp.'
      },
      {
        title: '67/67 ca kiểm thử đạt',
        detail: 'Kiểm chứng tự động đầy đủ từ cắt đường dài nhất, 4 kịch bản Seafarers tới phòng 5–6 người chơi và tự xả bài khi rớt mạng.'
      }
    ],
    modal: {
      subtitle: 'Web Board Game thời gian thực · Classic, Seafarers & Monopoly',
      problem: [
        'Board game chơi qua trình duyệt dễ gặp gian lận nếu để máy khách giữ trạng thái thật (soi được bài người khác qua DevTools) hoặc tự cho đặt nhà sai khoảng cách.',
        'Ở bàn Classic, người chơi hay ôm bài vượt mức hoặc bỏ cuộc sớm nếu mở đầu lệch tài nguyên; sang Seafarers dễ thừa Gỗ/Cừu; sang Monopoly dễ bế tắc khi mọi người giữ tiền mặt không mua đất.'
      ],
      solution: [
        'Tách toàn bộ bộ máy luật khỏi giao diện SVG: máy chủ giữ trạng thái gốc, xác thực từng hành động và lọc bỏ tên bài đối thủ trước khi gửi xuống từng người chơi.',
        'Áp dụng quy tắc cắt đôi Đường dài nhất khi đối thủ xây chen giữa; thêm tàu (Gỗ + Cừu) và mỏ Vàng chọn tài nguyên tự do ở Seafarers; thêm pha đấu giá bắt buộc và lãi chuộc thế chấp +10% ở Monopoly.'
      ],
      tableTitle: 'Bảng thông số luật & cân bằng 3 chế độ',
      tableHeaders: ['Chế độ', 'Quy tắc / Thông số', 'Mục đích thiết kế'],
      tableRows: [
        ['Classic', 'Quá 7 lá khi ra số 7 → bỏ ⌊tổng/2⌋ lá', 'Ép tiêu thụ bài theo lượt, tránh ôm tài nguyên chờ Thành phố'],
        ['Classic', 'Đường ≥ 5 cạnh / Quân ≥ 3 Hiệp sĩ → +2 VP', 'Mở hai đường tranh điểm lật kèo cho người hụt ô đất đẹp'],
        ['Seafarers', 'Tàu = 1 Gỗ + 1 Cừu; nối bộ–thủy phải có nhà ở bờ', 'Giải tỏa thừa Gỗ/Cừu và tạo điểm thắt ven biển để tranh giành'],
        ['Monopoly', 'Vốn $1.500; đổ đôi 3 lần → Tù; chuộc thế chấp +10%', 'Chặn chuỗi lượt vô hạn và ép tính toán tiền mặt trước khi gom đất']
      ],
      tests: [
        'Chạy lệnh npm test (node:test): đạt 67/67 ca kiểm thử (0 lỗi, tổng thời gian chạy ~5.68 giây).',
        'Phủ đầy đủ nhánh luật khó: cắt đường dài nhất khi bị xây chen giữa, dời tàu & cướp biển trên 4 kịch bản Seafarers, đấu giá/nợ/phá sản Monopoly, phòng mở rộng 5–6 người và tự động xả bài khi người chơi rớt mạng trong pha cướp.'
      ],
      screenshots: [
        {
          src: './assets/screenshots/catan-board.png',
          label: 'Bàn cờ Classic',
          caption: 'Hiển thị trực tiếp đỉnh xây dựng hợp lệ, tỷ lệ cảng 2:1 / 3:1 và lịch sử lượt.'
        },
        {
          src: './assets/screenshots/catan-monopoly.png',
          label: 'Màn Monopoly',
          caption: 'Giao diện 40 ô đất với pha đấu giá, xây nhà đồng màu và trạng thái thế chấp.'
        }
      ]
    }
  },

  featuredMods: [
    {
      id: 'survivalextend',
      name: 'SurvivalExtend',
      icon: './assets/icons/survivalextend.png',
      tagline: 'Cân bằng 4 mùa, thân nhiệt, độ khát, mất ngủ & dinh dưỡng',
      tags: ['Hệ thống sinh tồn', 'Minecraft 1.21.1'],
      repoUrl: 'https://github.com/hdang68/SurvivalExtend',
      defaultMedia: {
        src: './assets/gifs/survivalextend-demo.gif',
        label: 'Xem GIF',
        badge: 'GIF Gameplay',
        caption: 'Chuyển mùa thu sang mùa đông tuyết rơi, thanh HUD thân nhiệt – độ khát và bày thức ăn ra đĩa 3D.'
      },
      screenshots: [
        {
          src: './assets/screenshots/survival-seasons-autumn.png',
          label: 'Mùa thu',
          caption: 'Chu kỳ 28 ngày/mùa làm đổi màu tán lá và khóa tốc độ lớn của cây trồng trái mùa.'
        },
        {
          src: './assets/screenshots/survival-winter-freeze.png',
          label: 'Mùa đông',
          caption: 'Nhiệt độ hạ sâu buộc phải sưởi lửa, dùng máy điều hòa hoặc mặc giáp da giữ nhiệt.'
        },
        {
          src: './assets/screenshots/survival-nutrition-hud.png',
          label: 'HUD & Nước',
          caption: 'Thanh độ khát (20 điểm) phân biệt 5 loại chất lỏng và biểu tượng cảnh báo thân nhiệt.'
        },
        {
          src: './assets/screenshots/survival-table-food.png',
          label: 'Bàn ăn 3D',
          caption: 'Dọn nhiều món ra đĩa để giữ cân bằng 6 nhóm chất thay vì ăn lặp 1 loại thịt nướng.'
        }
      ],
      points: [
        'Mỗi năm gồm 4 mùa × 28 ngày (112 ngày/năm), giao mùa mượt trong 6 ngày đầu & 7 ngày cuối mùa khiến cây trồng trái vụ ngừng lớn và biên độ nhiệt thay đổi rõ theo mùa.',
        'Độ khát rút 1 điểm mỗi 90 giây (nhanh dần tới 4 giây/điểm khi nóng > 50°C); uống nước sông trực tiếp bị 35% dính độc 6s, phải dùng túi nước 7 ngụm đun 15s trên lửa trại để được +8 khát sạch.',
        'Mỗi mảnh giáp da giảm 10% tốc độ truyền nhiệt (đủ 4 món giảm 40%), đổi lại mặc full giáp nặng 20 điểm bị trừ 30% tốc độ chạy; thiếu chất xơ dưới 50 kéo dài thời gian hiệu ứng xấu tới 2.0×.'
      ],
      modal: {
        subtitle: 'Hệ thống sinh tồn đa biến · Minecraft 1.21.1 (Fabric)',
        problem: [
          'Sinh tồn gốc nhanh mất thử thách vì chỉ cần ăn một món thịt bò nướng là đủ sống cả game, còn áo giáp mạnh nhất mặc cố định từ sa mạc sang vùng tuyết không chịu bất lợi nào.',
          'Ngủ hay thức đêm hầu như chỉ bị Phantom quấy nhẹ, nước uống chưa tồn tại và nguồn nhiệt từ môi trường không tương tác với trang bị.'
        ],
        solution: [
          'Tạo đánh đổi trực tiếp giữa bảo vệ và môi trường: mỗi điểm giáp giảm 1.5% tốc độ di chuyển (full kim cương trừ 30%), còn giáp da giảm 40% tốc độ sốc nhiệt; đồ ăn chia 6 nhóm chất (Protein, Tinh bột, Béo, Xơ, Vitamin, Khoáng) thưởng thừa xơ ≥ 75 giảm 15% thời gian dính debuff.',
          'Áp dụng cơ chế chống phạt kép (vùng lạnh sẵn thì băng tuyết xung quanh giảm 80% tác động; vùng nóng ≥ 1.5 thì lửa/lava giảm 50%) và quán tính nhiệt tăng/giảm dần để người chơi kịp tìm chỗ trú.'
        ],
        tableTitle: 'Bảng thông số Độ khát & Ngưỡng Thân nhiệt / Mất ngủ',
        tableHeaders: ['Chỉ số', 'Ngưỡng / Đầu vào', 'Hiệu quả & Hình phạt thực tế'],
        tableRows: [
          ['Nước tinh khiết', 'Đun túi nước 15s (300 ticks)', '+8 khát, 0% trúng độc (tối đa 7 ngụm/túi)'],
          ['Nước sông / suối', 'Túi nước (30% độc) · Tay (35%)', '+4 khát (túi) hoặc đầy 20 (tay), độc 6s + chóng mặt 5s'],
          ['Nước đầm lầy / Biển', 'Đầm lầy · Nước biển mặn', 'Đầm lầy: +1 khát & 100% độc 5s · Biển: trừ -8 khát'],
          ['Thân nhiệt lạnh', '< 10°C → < 0°C → < -20°C', '<10°C đốt Carbs/Fat giữ ấm; <0°C chậm 20%; <-20°C cấm sprint & mất 1 máu/3s'],
          ['Thân nhiệt nóng', '> 32°C → > 40°C → > 50°C', '>32°C tan băng tay; >40°C chậm 15% & chóng mặt khi chạy; >50°C bốc cháy'],
          ['Thiếu ngủ', '2–3 ngày · 4–5 · 6–7 · ≥ 8 ngày', 'Tầng 1: ảo giác tiếng Creeper → Tầng 4: buồn nôn/chóng mặt liên tục']
        ],
        tests: [
          'Chưa dùng unit test tự động cho logic mod; đã kiểm thử trực tiếp trên client Minecraft 1.21.1 ở chế độ Sinh tồn và Sáng tạo.',
          'Đã kiểm chứng thực tế: đun túi nước đủ 15 giây trên lửa trại chuyển sang nước sạch, kiểm tra tỷ lệ tụt khát và chóng mặt khi chạy bộ ở Sa mạc > 40°C, kiểm tra mất dần 4 tầng thiếu ngủ và đổi mùa bằng lệnh.'
        ]
      }
    },
    {
      id: 'villagermod',
      name: 'VillagerVjp',
      icon: './assets/icons/villagermod.png',
      tagline: 'Thang uy tín -100..+100, chống ép giá & pha bình thuốc',
      tags: ['Kinh tế NPC & AI', 'Minecraft 1.21.1'],
      repoUrl: 'https://github.com/hdang68/VillagerVjp',
      defaultMedia: {
        src: './assets/gifs/villagermod-demo.gif',
        label: 'Xem GIF',
        badge: 'GIF Gameplay',
        caption: 'Hiệp sĩ cưỡi ngựa đánh quái, thoại nổi theo ngữ cảnh, khung đo uy tín khi trao đổi và bình thuốc lớn.'
      },
      screenshots: [
        {
          src: './assets/screenshots/villager-knight-village.png',
          label: 'Hiệp sĩ tuần tra',
          caption: 'Dân làng nhận kiếm sắt + 2 cấp độ có thể chuyển nghề Hiệp sĩ cầm thương bảo vệ làng.'
        },
        {
          src: './assets/screenshots/villager-dialogue.png',
          label: 'Thoại ngữ cảnh',
          caption: 'Câu thoại phản ứng theo 3 trục: Tình huống (gặp quái, trời mưa, chào hỏi) × Thiện cảm × Tính cách.'
        },
        {
          src: './assets/screenshots/villager-trade-affinity.png',
          label: 'Thang uy tín',
          caption: 'Hiển thị trực tiếp điểm thiện cảm -100..+100 ngay trong màn giao dịch để rõ lý do tăng giảm giá.'
        },
        {
          src: './assets/screenshots/villager-flasks.png',
          label: 'Bình pha chế',
          caption: 'Gom nhiều bình thuốc vào bình lớn, hạ 1 cấp thuốc tức thời để đổi lấy số ngụm và độ tiện mang.'
        }
      ],
      points: [
        'Thang uy tín -100..+100 (5 bậc từ Thù địch đến Bạn thân): đánh dân làng trừ 5 điểm (nhân chứng 10 block cùng trừ 5), giết trừ 20 điểm (16 block), rơi xuống dưới -50 bị khóa giao dịch hẳn.',
        'Khóa trần +50 cho việc farm giao dịch (+1 hoặc +2 điểm) và đánh quái cạnh làng (+1 điểm trong 14 block): không thể cày lên Bạn thân (> 60) nếu không chữa zombie dân làng (+25) hoặc thắng đột kích; lỗi vặt chỉ trừ xuống đáy -49.',
        'Pha trộn bình thuốc lớn bắt buộc giảm 1 bậc sức mạnh với thuốc tức thời (Hồi máu/Sát thương), trong khi thuốc duy trì chia (tổng thời gian / số bình) / 3 rồi nhân số lượng bình cùng loại để thưởng gom đúng hệ.'
      ],
      modal: {
        subtitle: 'Chỉnh kinh tế giao dịch & hành vi dân làng · Minecraft 1.21.1 (Fabric)',
        problem: [
          'Dân làng gốc dễ bị lợi dụng qua vòng lặp giao dịch lặp vô hạn hoặc thiếu phản hồi rõ ràng khi người chơi vừa đánh làng vừa đi mua đồ.',
          'Ngoài ra các bình thuốc đơn chiếm nhiều ô túi đồ khi đi xa, trong khi dân làng gần như đứng im chịu trận nếu làng thiếu Iron Golem.'
        ],
        solution: [
          'Tách nguồn điểm cộng để chống cày lặp: cày trade và đánh quái lẻ chạm trần +50 (mức Friendly, giảm ~25% giá), muốn mở mức Bạn thân (> 60) và hưởng giảm sâu tới -50% buộc phải chữa dân làng bị Zombie (+25 điểm) hoặc bảo vệ thành công cuộc đột kích.',
          'Áp dụng đánh đổi giá trên tính cách (-20% với Hào phóng, +40% với Keo kiệt), mở sửa đồ tại chỗ theo cấp nghề (20 độ bền/1 emerald, thêm thuế 0.5/mỗi phù phép) và nerf -1 bậc với thuốc tức thời khi trộn nhiều bình.'
        ],
        tableTitle: 'Thang uy tín -100..+100 & Quy tắc cân bằng giao dịch / thuốc',
        tableHeaders: ['Cơ chế', 'Ngưỡng / Công thức', 'Lý do & Tác động cân bằng'],
        tableRows: [
          ['5 bậc uy tín', '≤-50 Thù địch · -49..-10 Ghét · -9..20 Thường · 21..60 Thân · >60 Bạn thân', '≤ -50 khóa sạch giao dịch và đuổi khách'],
          ['Khóa trần +50', 'Trade (+1/+2) & Giết quái (+1) tối đa đến +50', 'Chặn farm trade vô hạn lên Bạn thân; phải chữa Zombie (+25)'],
          ['Đáy lỗi vặt -49', 'Phá lúa / xô đẩy chỉ trừ tối đa xuống -49', 'Tránh làm cả làng biến thành Thù địch vì lỡ tay'],
          ['Công thức giá', 'Hệ số = Tài năng - (Uy tín / 100) × 50%', 'Giới hạn giá cuối luôn nằm trong 1 emerald .. maxStack'],
          ['Trộn thuốc', 'Tức thời: maxAmp - 1 · Duy trì: ((tổng/N)/3) × N', 'Chống dồn hồi máu cấp II nhiều ngụm, thưởng gom cùng buff'],
          ['Sửa đồ thợ rèn', '20 độ bền/emerald; thuế = 1 + 0.5 × số enchant', 'Đồ phù phép ép thợ ≥ Lv3 và tốn emerald tăng dần']
        ],
        tests: [
          'Chưa dùng unit test tự động cho logic mod; đã kiểm thử trực tiếp trên client Minecraft 1.21.1 trong làng sa mạc và đồng bằng.',
          'Đã xác nhận: điểm từ trade/đánh quái chững lại đúng mốc +50, chữa dân làng zombie nhảy +25 điểm vượt qua mốc 60, tấn công dân làng làm nhân chứng quanh 10 block đồng loạt hiện thoại cảnh báo và trừ điểm, Hiệp sĩ cưỡi ngựa tự lao vào Husk.'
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
        'Cá sấu đầm lầy 2 phần thân biết đớp rồi lôi xuống nước, kèm đại bàng, gia súc hoang dã và đất trồng màu mỡ.',
      screenshots: [
        {
          src: './assets/screenshots/birdy-crocodile-swamp.png',
          label: 'Cá sấu đầm lầy',
          caption: 'Cá sấu bơi tuần tra đầm lầy với vùng va chạm tách riêng giữa phần đầu và thân đuôi.'
        },
        {
          src: './assets/screenshots/birdy-custom-cattle.png',
          label: 'Bầy đàn & Đất tốt',
          caption: 'Gia súc tự nhiên và đất trồng màu mỡ đặt gần khu vực ven sông.'
        }
      ],
      modal: {
        subtitle: 'AI sinh thái & Thực thể đa phần thân · Minecraft 1.21.1',
        problem: [
          'Vùng sông nước và đầm lầy ở bản gốc thiếu mối nguy đặc thù theo địa hình, còn quái thường chỉ có 1 hộp va chạm vuông nên đánh trực diện ở góc nào cũng giống nhau.'
        ],
        solution: [
          'Tách cá sấu thành hai phần thân (đầu và thân/đuôi) kết hợp cơ chế đớp lôi con mồi xuống nước kèm thao tác giằng thoát; thêm đất canh tác màu mỡ để khuyến khích chấp nhận rủi ro khi định cư ven đầm lầy.'
        ],
        tests: [
          'Kiểm thử trực tiếp in-game: xác nhận cá sấu giữ đúng 2 vùng va chạm ở đầm lầy ngập nước và đồng bộ mượt lúc kéo trốn.'
        ]
      }
    },
    {
      id: 'ready4war',
      name: 'Ready4War',
      icon: './assets/icons/ready4war.png',
      tag: 'Xe kéo & Pháo',
      gif: './assets/gifs/ready4war-demo.gif',
      repoUrl: 'https://github.com/hdang68/Ready4War',
      summary:
        'Xe ngựa kéo đôi xoay theo hướng hai con ngựa, thuyền buồm vượt biển nhiều người ngồi và pháo bắn đạn riêng để công thành.',
      screenshots: [
        {
          src: './assets/screenshots/ready4war-carriage-horses.png',
          label: 'Xe ngựa & Pháo',
          caption: 'Xe ngựa kéo đôi, bệ pháo công thành và hàng rào chông bảo vệ trước cổng.'
        },
        {
          src: './assets/screenshots/ready4war-sailboat.png',
          label: 'Thuyền buồm',
          caption: 'Thuyền buồm chở đội hình di chuyển đường biển.'
        }
      ],
      modal: {
        subtitle: 'Phương tiện kéo đôi & Công thành · Minecraft 1.21.1',
        problem: [
          'Vận chuyển đồ nặng đường dài và công phá tường thành trong chơi nhiều người thiếu phương tiện có quán tính và nhịp nạp rõ ràng.'
        ],
        solution: [
          'Làm càng xe xoay bám theo vị trí thực của hai con ngựa kéo phía trước; tách bệ pháo dùng đạn riêng nạp chậm nhưng uy lực cao, đồng thời hỗ trợ gắn trên khối kiến trúc di động.'
        ],
        tests: [
          'Kiểm thử trực tiếp trên client: kiểm tra xe đôi chạy rẽ góc trên đường đá, độ nổi thuyền buồm trên biển và góc bắn bệ pháo.'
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
        'Thú cưỡi Griffin bay giới hạn bằng thanh thể lực, boss Nhân mã đánh tầm trung và Người sói tăng sức mạnh đúng đêm trăng tròn.',
      screenshots: [
        {
          src: './assets/screenshots/guardian-griffin.png',
          label: 'Griffin & Nhân mã',
          caption: 'Griffin có cánh, trùm Nhân mã mặc giáp và đại bàng núi.'
        },
        {
          src: './assets/screenshots/guardian-werewolf.png',
          label: 'Đêm Trăng tròn',
          caption: 'Người sói đổi trạng thái và tăng tốc truy đuổi vào đúng pha trăng tròn.'
        }
      ],
      modal: {
        subtitle: 'Cân bằng thú bay & Chu kỳ Trăng tròn · Minecraft 1.21.1',
        problem: [
          'Thú cưỡi bay nếu không giới hạn năng lượng sẽ làm mất hết giá trị của đường bộ, còn quái ban đêm thông thường có độ khó bằng phẳng mỗi ngày.'
        ],
        solution: [
          'Gắn thanh thể lực tiêu hao lúc lướt và bổ nhào cho Griffin để buộc phải chọn điểm hạ cánh; gắn biến hình Người sói theo pha mặt trăng nhằm tạo những đêm đột biến nguy hiểm rõ rệt.'
        ],
        tests: [
          'Kiểm thử in-game: xác nhận hoạt ảnh vỗ cánh/bổ nhào Griffin, giao chiến boss Nhân mã và trạng thái Người sói vào đêm trăng tròn.'
        ]
      }
    },
    {
      id: 'bloodmoon',
      name: 'BloodMoon',
      icon: './assets/icons/bloodmoon.png',
      tag: 'Thảm họa ban đêm',
      gif: './assets/gifs/bloodmoon-demo.gif',
      repoUrl: 'https://github.com/hdang68/BloodMoon',
      summary:
        'Ngẫu nhiên nhuộm đỏ bầu trời đêm, khóa giường ngủ và thả bầy Ghoul cùng Zombie biết phá tường đất gỗ để buộc xây nhà kiên cố.',
      screenshots: [
        {
          src: './assets/screenshots/bloodmoon-horde.png',
          label: 'Đêm Trăng Máu',
          caption: 'Bầu trời đỏ rực cùng đám quái tinh anh đột kích căn cứ.'
        },
        {
          src: './assets/screenshots/bloodmoon-handbook.png',
          label: 'Sổ tay Quái vật',
          caption: 'Sổ tay quay mô hình 3D trực tiếp từng loài quái để xem trước đòn đánh và điểm yếu.'
        }
      ],
      modal: {
        subtitle: 'Chống tua đêm & Quái phá block · Minecraft 1.21.1',
        problem: [
          'Trong Minecraft thường, người chơi chỉ cần dựng 4 bức tường gỗ hoặc đặt giường bấm ngủ là bỏ qua hoàn toàn mọi nguy hiểm ban đêm.'
        ],
        solution: [
          'Khóa tương tác ngủ giường trong suốt đêm Trăng máu, cho nhóm quái tinh anh khả năng đập vỡ vật liệu mềm (đất, gỗ) để ép nâng cấp tường đá/bẫy và thêm Sổ tay 3D giúp người chơi chuẩn bị trước.'
        ],
        tests: [
          'Kiểm thử trực tiếp trên client: kích hoạt đêm Trăng máu xác nhận bầu trời đỏ không mưa, giường bị chặn ngủ và giao diện Sổ tay dựng mô hình 3D trơn tru.'
        ]
      }
    }
  ]
};
