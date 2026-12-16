window.PORTFOLIO_DATA = {
  catan: {
    media: [
      {
        src: './assets/gifs/catan-demo.gif',
        thumb: './assets/screenshots/catan-board.png',
        label: 'Xem GIF',
        badge: 'GIF Thực tế',
        isGif: true,
        caption: 'Vào phòng, đặt nhà ban đầu, tung xúc xắc, nhận thẻ tài nguyên và kéo thả bàn cờ SVG.'
      },
      {
        src: './assets/screenshots/catan-board.png',
        thumb: './assets/screenshots/catan-board.png',
        label: 'Bàn cờ Classic',
        badge: 'Ảnh chụp',
        caption: 'Bàn cờ lục giác vẽ bằng SVG, hiện sẵn các điểm đặt nhà hợp lệ, lịch sử lượt đi và khung đổi bài.'
      },
      {
        src: './assets/screenshots/catan-lobby.png',
        thumb: './assets/screenshots/catan-lobby.png',
        label: 'Sảnh chờ',
        badge: 'Ảnh chụp',
        caption: 'Màn hình lập phòng chung mã 5 ký tự, cho chọn chế độ chơi và mức điểm thắng trước khi bắt đầu.'
      },
      {
        src: './assets/screenshots/catan-monopoly.png',
        thumb: './assets/screenshots/catan-monopoly.png',
        label: 'Chế độ Tỷ phú',
        badge: 'Ảnh chụp',
        caption: 'Bàn Monopoly dùng chung phòng chờ nhưng tách riêng luật tung đôi, đấu giá đất, xây nhà và thế chấp.'
      }
    ],
    modes: {
      classic: {
        title: 'Classic — Lượt đi, giới hạn 7 lá & Cạnh tranh đường dài',
        points: [
          'Hai lượt đặt nhà đầu đi theo thứ tự 1-2-3-4 rồi 4-3-2-1 để người cuối vẫn chọn được hai ô tài nguyên tốt liên tiếp.',
          'Không được xây nhà sát nhà khác trong phạm vi 1 cạnh; giữ quá 7 lá khi có người đổ ra số 7 phải bỏ nửa số bài để tránh tích trữ quá nhiều.',
          'Đường dài nhất (từ 5 cạnh trở lên) tự tính bằng duyệt đồ thị (DFS) và bị cắt đôi nếu đối thủ xây nhà chèn giữa tuyến đường.'
        ],
        rules: [
          { label: 'Số 7 & Tên cướp', desc: 'Chặn không cho một ô đất sinh tài nguyên và rút ngẫu nhiên 1 lá bài từ chủ nhà đứng cạnh.' },
          { label: 'Cảng 3:1 và 2:1', desc: 'Cho đổi tài nguyên ngay cả khi nhà xuất phát bị thiếu gỗ, gạch hoặc lúa.' },
          { label: 'Thưởng cuối trận', desc: 'Có hai mũi tranh 2 điểm (Đường dài nhất, Quân mạnh nhất) để người đi sau vẫn lật kèo được.' }
        ]
      },
      seafarers: {
        title: 'Seafarers — Vượt biển mở rộng, Mỏ Vàng & Tàu thủy',
        points: [
          'Mở rộng bản đồ thành nhiều hòn đảo ngăn bởi ô Biển; thêm mỏ Vàng cho người chơi tự chọn 1 tài nguyên bất kỳ khi trúng số.',
          'Dùng Gỗ + Cừu đóng Tàu thủy bắc qua đảo mới; con tàu ở cuối tuyến chưa bị khóa bởi nhà được nhấc dời sang chỗ khác.',
          'Cấm nối thẳng Đường bộ sang Tàu thủy nếu ở giữa không có Cảng hoặc khu định cư ven bờ; có thêm Cướp biển chặn đóng tàu.'
        ],
        rules: [
          { label: 'Tiêu thụ Gỗ & Cừu', desc: 'Tạo chỗ xài cho Gỗ và Cừu, vốn rất dễ bị dư thừa vào giữa trận ở bản Classic.' },
          { label: 'Đảo Vàng xa bờ', desc: 'Ép người chơi chọn giữa xây chắc ở đảo gốc hay tốn lượt đóng tàu ra đảo giữa.' },
          { label: 'Tách mạng bộ – thủy', desc: 'Thuật toán kiểm tra kỹ giao điểm bờ biển để không gộp nhầm độ dài đường bộ với tàu thủy.' }
        ]
      },
      monopoly: {
        title: 'Monopoly — Đấu giá công khai, Nhà đồng màu & Thế chấp',
        points: [
          'Dùng chung sảnh chờ 5 ký tự nhưng chạy luật riêng: tung 2 xúc xắc và bị đưa vào Tù nếu đổ ra số đôi 3 lần liên tiếp.',
          'Khi dẫm lên ô đất trống mà không mua, trò chơi tự mở đấu giá cho cả bàn thay vì bỏ qua ô đó.',
          'Phải rải đều Nhà giữa các ô cùng nhóm màu trước khi lên Khách sạn; đất thế chấp tạm ngưng thu tiền thuê và mất 10% lãi lúc chuộc.'
        ],
        rules: [
          { label: 'Đấu giá bắt buộc', desc: 'Giữ dòng tiền và đất lưu thông ngay cả khi người tung xúc xắc rơi vào ô không muốn mua.' },
          { label: 'Áp lực tiền mặt', desc: 'Mua đất ồ ạt dễ cạn tiền mặt để trả tiền thuê, buộc phải thế chấp đúng lúc.' },
          { label: 'Thanh lý phá sản', desc: 'Tự động bán nhà giá nửa gốc và bàn giao tài sản nếu người chơi không đủ tiền trả nợ.' }
        ]
      }
    },
    architecture: [
      {
        title: 'Xử lý luật trên máy chủ',
        detail: 'Tung xúc xắc, kiểm tra chỗ xây nhà, tính đường dài hay đổi bài cảng đều do phần luật máy chủ (src/game/*, src/monopoly/*) kiểm tra trước khi phát cho mọi màn hình.'
      },
      {
        title: 'Không lộ bài đối thủ',
        detail: 'Trước khi gửi dữ liệu xuống từng trình duyệt qua Socket.IO, hàm getPlayerView() cắt bỏ toàn bộ tên lá bài trên tay người khác, chỉ giữ tổng số lá công khai.'
      },
      {
        title: '67 ca kiểm thử luật',
        detail: 'Chạy bằng node:test cho các tình huống dễ lỗi như cắt đường dài nhất khi bị đối thủ chen giữa, dời tàu Seafarers và thế chấp Monopoly.'
      }
    ]
  },

  featuredMods: [
    {
      id: 'survivalextend',
      name: 'SurvivalExtend',
      icon: './assets/icons/survivalextend.png',
      tagline: '4 mùa, thân nhiệt, độ khát, mất ngủ & dinh dưỡng',
      tags: ['Sinh tồn', 'Minecraft 1.21.1'],
      repoUrl: 'https://github.com/hdang68/SurvivalExtend',
      defaultMedia: {
        src: './assets/gifs/survivalextend-demo.gif',
        label: 'Xem GIF',
        badge: 'GIF Gameplay',
        caption: 'Chuyển mùa thu sang mùa đông tuyết rơi, thanh HUD thân nhiệt – độ khát và dọn thức ăn ra đĩa 3D.'
      },
      screenshots: [
        {
          src: './assets/screenshots/survival-seasons-autumn.png',
          label: 'Mùa thu',
          caption: 'Màu lá và tốc độ lớn của cây trồng đổi theo từng mùa trong năm.'
        },
        {
          src: './assets/screenshots/survival-winter-freeze.png',
          label: 'Mùa đông',
          caption: 'Trời lạnh dần xuống buộc phải đứng gần lửa, mặc giáp ấm hoặc đặt máy điều hòa nhiệt.'
        },
        {
          src: './assets/screenshots/survival-nutrition-hud.png',
          label: 'HUD & Nước',
          caption: 'Thêm thanh độ khát (phân biệt nước bẩn/nước sạch) và biểu tượng mặt trời báo nóng lạnh.'
        },
        {
          src: './assets/screenshots/survival-table-food.png',
          label: 'Bàn ăn 3D',
          caption: 'Bày thức ăn lên đĩa để giữ đa dạng dinh dưỡng, tránh ăn lặp mãi một món bị giảm hồi đói.'
        }
      ],
      points: [
        'Cây trồng chỉ lớn bình thường vào đúng mùa; lá cây, tuyết rơi và nhiệt độ ngoài trời chuyển dần suốt 4 mùa.',
        'Nước uống chia mức sạch – bẩn dễ gây khát; thức đêm không ngủ liên tiếp bị 4 tầng phạt tốc độ đào và tầm nhìn.',
        'Giáp nặng giữ ấm tốt lúc trời tuyết nhưng khiến thân nhiệt tăng nhanh khi đi sa mạc; ăn mãi 1 loại thịt làm giảm độ hồi no.'
      ],
      modal: {
        subtitle: 'Mod Minecraft 1.21.1 (Fabric)',
        highlights: [
          'SeasonManager: đổi màu tán lá và làm chậm hoặc khóa sinh trưởng cây trái mùa.',
          'ClimateControllerBlock: khối điều hòa tạo vùng ổn định nhiệt trong nhà, tốn nhiên liệu để chạy.',
          'WaterQualityHelper: phân biệt nước sông bẩn, nước lọc thô và nước sạch đun sôi.',
          'FoodNutritionManager & NutritionComponentImpl: nhớ lịch sử các món vừa ăn gần đây và thưởng khi ăn đủ nhóm chất trên đĩa 3D (Plate).'
        ],
        details: [
          'InsomniaManager chia 4 mức thiếu ngủ tăng dần thay vì chỉ đợi Phantom xuất hiện.',
          'Buộc mang theo quần áo/nước dự phòng khi đi qua các vùng nóng lạnh khác nhau thay vì mặc 1 bộ giáp từ đầu đến cuối.',
          'HUD nhiệt độ và độ khát gọn nhẹ ngay trên thanh công cụ.'
        ]
      }
    },
    {
      id: 'villagermod',
      name: 'VillagerVjp',
      icon: './assets/icons/villagermod.png',
      tagline: 'Uy tín -100..+100, dân làng Hiệp sĩ & bình thuốc lớn',
      tags: ['Dân làng & AI', 'Minecraft 1.21.1'],
      repoUrl: 'https://github.com/hdang68/VillagerVjp',
      defaultMedia: {
        src: './assets/gifs/villagermod-demo.gif',
        label: 'Xem GIF',
        badge: 'GIF Gameplay',
        caption: 'Hiệp sĩ cưỡi ngựa đánh quái, thoại nổi của dân làng, thanh đo uy tín khi giao dịch và bình thuốc lớn.'
      },
      screenshots: [
        {
          src: './assets/screenshots/villager-knight-village.png',
          label: 'Hiệp sĩ tuần tra',
          caption: 'Dân làng đổi nghề thành Hiệp sĩ cầm thương đánh quái, có thể cưỡi ngựa bảo vệ làng.'
        },
        {
          src: './assets/screenshots/villager-dialogue.png',
          label: 'Thoại ngữ cảnh',
          caption: 'Câu thoại nổi thay đổi theo hoàn cảnh (đang gặp quái, trời mưa, chào hỏi) và độ thân quen.'
        },
        {
          src: './assets/screenshots/villager-trade-affinity.png',
          label: 'Thang uy tín',
          caption: 'Khung trao đổi hiện rõ điểm uy tín từ -100 đến +100 để biết vì sao món hàng đang giảm hay tăng giá.'
        },
        {
          src: './assets/screenshots/villager-flasks.png',
          label: 'Bình pha chế',
          caption: 'Bình thuốc cỡ lớn đựng nhiều ngụm, pha kéo dài thời gian nhưng giảm đi 1 cấp sức mạnh thuốc.'
        }
      ],
      points: [
        'Điểm uy tín từ -100 đến +100 thay đổi theo việc bảo vệ làng hay đánh dân làng; khóa mức giảm giá tối đa ở +50 để chặn mẹo biến zombie rồi chữa liên tục ép mọi món về 1 emerald.',
        'Dân làng có câu thoại ngắn bật lên theo hoàn cảnh (gặp quái hét đóng cửa, thân quen thì chào) và có nghề Hiệp sĩ cầm thương tuần tra.',
        'Bình thuốc lớn uống được nhiều lần, máy pha trộn kéo dài thời gian hiệu ứng nhưng phải chịu giảm 1 cấp lực thuốc.'
      ],
      modal: {
        subtitle: 'Mod Minecraft 1.21.1 (Fabric)',
        highlights: [
          'AffinityManager: lưu điểm thiện cảm -100..+100, khóa trần chiết khấu ở +50 để giữ giá trị tài nguyên.',
          'DialogueManager: chọn lời thoại dựa theo Tình huống × Thiện cảm × Tính cách từng dân làng.',
          'Nghề Hiệp sĩ (villagermod:knight) cầm Thương (villagervjp:lance) tham chiến bảo vệ làng cùng Iron Golem.',
          'PotionMixer & villagervjp:large_flask: đánh đổi sức mạnh tức thời lấy thời gian kéo dài cho chuyến đi xa.'
        ],
        details: [
          'Ngăn được mẹo farm giá rẻ quen thuộc của Minecraft gốc mà vẫn thưởng cho người chơi hay chăm làng.',
          'Dân làng chạy trốn phát cảnh báo rõ khi quái tấn công, dễ quan sát hơn lúc chơi.'
        ]
      }
    }
  ],

  otherMods: [
    {
      id: 'birdy',
      name: 'Birdy',
      icon: './assets/icons/birdy.png',
      tag: 'Sinh vật & AI',
      gif: './assets/gifs/birdy-demo.gif',
      repoUrl: 'https://github.com/hdang68/Birdy',
      summary:
        'Thêm cá sấu 2 phần thân dưới đầm lầy biết đớp rồi lôi xuống nước, kèm đại bàng bay lượn, gia súc hoang dã và khối đất trồng cây màu mỡ.',
      screenshots: [
        {
          src: './assets/screenshots/birdy-crocodile-swamp.png',
          label: 'Cá sấu đầm lầy',
          caption: 'Cá sấu bơi dưới nước đầm lầy với khung va chạm tách riêng giữa phần đầu và thân đuôi.'
        },
        {
          src: './assets/screenshots/birdy-custom-cattle.png',
          label: 'Bầy đàn & Đất tốt',
          caption: 'Các loài bò, thú hoang dã và khối đất màu mỡ (RichFarmlandBlock).'
        }
      ],
      modal: {
        subtitle: 'Mod Minecraft 1.21.1',
        highlights: [
          'CrocodileEscapePayload: đồng bộ lúc người chơi vùng vẫy thoát khỏi cú ngoạm của cá sấu giữa client và server.',
          'Cá sấu có hộp va chạm 2 phần thân riêng thay vì 1 khối vuông như quái thường.',
          'RichFarmlandBlock khuyến khích trồng trọt gần khu vực đầm lầy nguy hiểm.'
        ],
        details: [
          'Làm vùng sông nước và đầm lầy bớt trống trải nhờ thêm chim đại bàng và sinh vật ăn thịt dưới nước.'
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
        'Thêm xe ngựa kéo đôi chạy theo chuyển động hai con ngựa, thuyền buồm vượt biển và bệ pháo bắn đạn riêng (cannon_ball) để công thành.',
      screenshots: [
        {
          src: './assets/screenshots/ready4war-carriage-horses.png',
          label: 'Xe ngựa & Pháo',
          caption: 'Xe ngựa kéo đôi đặt cạnh bệ pháo công thành và hàng rào chông gỗ.'
        },
        {
          src: './assets/screenshots/ready4war-sailboat.png',
          label: 'Thuyền buồm',
          caption: 'Thuyền buồm chở được nhiều người và giữ độ nổi ổn định trên biển.'
        }
      ],
      modal: {
        subtitle: 'Mod Minecraft 1.21.1',
        highlights: [
          'CarriagePhysics: tính hướng rẽ của càng xe bám theo hai con ngựa kéo phía trước.',
          'ValkyrienSkiesCompat: hỗ trợ đặt và bắn pháo trên các công trình khối di động của Valkyrien Skies.',
          'Bệ pháo dùng đạn cannon_ball có tốc độ nạp chậm nhưng sát thương cao.'
        ],
        details: [
          'Phục vụ chở đồ đường dài và phá công trình phòng ngự khi chơi chung nhiều người.'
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
        'Thêm thú cưỡi Griffin bay có thanh thể lực (tránh bay mãi không nghỉ), boss Nhân mã tầm trung và Người sói hóa hình vào đêm trăng tròn.',
      screenshots: [
        {
          src: './assets/screenshots/guardian-griffin.png',
          label: 'Griffin & Nhân mã',
          caption: 'Griffin có cánh, Nhân mã thiết giáp và đại bàng núi.'
        },
        {
          src: './assets/screenshots/guardian-werewolf.png',
          label: 'Đêm Trăng tròn',
          caption: 'Người sói biến hình và tăng sức mạnh theo đúng pha trăng tròn.'
        }
      ],
      modal: {
        subtitle: 'Mod Minecraft 1.21.1',
        highlights: [
          'Griffin dùng thanh thể lực lúc lướt và bổ nhào trên không để giữ cân bằng với đường bộ.',
          'Người sói chỉ phát huy tối đa sức mạnh vào đúng đêm trăng tròn thay vì mọi đêm như nhau.',
          'Boss Nhân mã có đòn húc tầm trung, ép giữ khoảng cách khi giao chiến.'
        ],
        details: [
          'Giữ lại giá trị đi lại bình thường dù người chơi đã bắt được thú bay.'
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
        'Thỉnh thoảng biến ban đêm thành Trăng máu: bầu trời nhuộm đỏ, tắt nút ngủ trên giường và thả bầy Ghoul, Zombie biết phá cửa gỗ tường đất vào nhà.',
      screenshots: [
        {
          src: './assets/screenshots/bloodmoon-horde.png',
          label: 'Đêm Trăng Máu',
          caption: 'Bầu trời đỏ rực cùng bầy Ghoul và quái tinh anh tập kích ban đêm.'
        },
        {
          src: './assets/screenshots/bloodmoon-handbook.png',
          label: 'Sổ tay Quái vật',
          caption: 'Sổ tay quay được mô hình 3D trực tiếp từng quái kèm thông tin điểm yếu.'
        }
      ],
      modal: {
        subtitle: 'Mod Minecraft 1.21.1',
        highlights: [
          'Chặn tua nhanh đêm bằng giường ngủ trong thời gian Trăng máu.',
          'Quái tinh anh biết phá các khối yếu như gỗ, đất để ép người chơi nâng cấp tường đá hoặc bẫy phòng thủ.',
          'Sổ tay quái vật hiển thị thẳng mô hình 3D để xem trước thông số.'
        ],
        details: [
          'Giải quyết chuyện chỉ cần 4 bức tường gỗ hoặc đặt cái giường là qua đêm an toàn ở Minecraft thường.'
        ]
      }
    }
  ]
};
