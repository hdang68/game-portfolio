window.PORTFOLIO_DATA = {
  PROFILE: {
    name: 'Hai Dang',
    handle: 'Brynden',
    githubUrl: 'https://github.com/hdang68',
    stats: [
      { value: '7', label: 'Dự án hoàn chỉnh', sub: '1 Web Game + 6 Minecraft 1.21.1 Mods' },
      { value: '3', label: 'Bộ luật Board Game', sub: 'Catan Classic, Seafarers & Cờ Tỷ Phú' },
      { value: '67 / 67', label: 'Rule Tests Pass', sub: '8 bộ test luật & Socket (node:test)' },
      { value: '50,460', label: 'Dòng code Logic', sub: '15,729 JS + 34,731 Java (6 Mods)' }
    ]
  },

  DESIGN_PILLARS: [
    {
      domain: 'Board Game • Authoritative State',
      title: 'Ẩn thông tin đối thủ & chống kẹt pha trên mạng',
      problem: 'Board game nhiều người dễ hỏng ván nếu JSON làm lộ bài ẩn hoặc người thoát ngang khóa chết pha bỏ bài số 7.',
      logic:
        'Tách toàn bộ luật vào engine thuần và lọc từng gói qua getPlayerView(). Dùng DFS backtracking tính Longest Road có cắt đỉnh đối thủ; mất kết nối lúc ra 7 tự chạy autoDiscardForPlayer() để giữ nhịp bàn.',
      project: 'Áp dụng trong Catan Online'
    },
    {
      domain: 'Economy & AI • Anti-Exploit',
      title: 'Khóa trần uy tín & đánh đổi pha thuốc',
      problem: 'Cộng điểm tuyến tính dễ bị spam trade kịch trần, còn va chạm nhẹ lại làm cả làng hóa thù.',
      logic:
        'Dải -100..+100 khóa trần trade/diệt quái tại +50 (muốn lên Best Friend > 60 phải thắng Raid/chữa Zombie) và kẹp đáy lỗi vặt ở -49. PotionMixer thưởng cộng hưởng thuốc duy trì nhưng giảm 1 bậc thuốc tức thời.',
      project: 'Áp dụng trong VillagerVjp'
    },
    {
      domain: 'Survival • Coupled Systems',
      title: 'Liên kết nhân–quả Mùa, Nhiệt, Nước & Dinh dưỡng',
      problem: 'Các thanh nhu cầu tách rời dễ biến lối chơi thành thao tác bấm cho đầy thanh số.',
      logic:
        'Sóng hình thang 4 mùa + trung bình biome 3×3 chunk đẩy >30°C tụt nước nhanh, >40°C chạy/nhảy gây choáng; giáp trừ 1.5% tốc/điểm; cạn Carbs (<20) mới đốt vào Protein.',
      project: 'Áp dụng trong SurvivalExtend'
    }
  ],

  CATAN: {
    repoUrl: 'https://github.com/hdang68/CantanByHdang',
    screenshots: [
      {
        id: 'board',
        label: 'Bàn cờ Catan SVG',
        src: './assets/screenshots/catan-board.png',
        caption: 'Bàn cờ Catan Classic vẽ bằng SVG: 19 hex, cảng, xúc xắc, ngân hàng hữu hạn và nhật ký ván đấu'
      },
      {
        id: 'monopoly',
        label: 'Bàn cờ Cờ Tỷ Phú',
        src: './assets/screenshots/catan-monopoly.png',
        caption: 'Chế độ Cờ Tỷ Phú 40 ô chạy cùng sảnh chờ phòng chơi Socket.IO'
      },
      {
        id: 'lobby',
        label: 'Sảnh chờ phòng',
        src: './assets/screenshots/catan-lobby.png',
        caption: 'Sảnh chờ tạo/vào phòng mã 5 ký tự, chọn chế độ, bản đồ ngẫu nhiên, mở rộng 5–6 người và đổi màu'
      }
    ],
    modes: {
      classic: {
        title: 'Catan Classic (4 người & 5–6 người) — Chống snowball & Toàn vẹn luật',
        bullets: [
          'Khởi tạo 2 vòng ngược chiều: đặt xong nhà thứ 2 ở vòng ngược mới nhận tài nguyên liền kề (trừ Sa mạc); sinh map ngẫu nhiên tự chặn hai số đỏ 6 và 8 đứng cạnh nhau.',
          'Thuật toán Longest Road bằng DFS (calculateLongestRoad): duyệt đồ thị đường không lặp cạnh, cắt tuyến tại đỉnh có nhà đối thủ và tính lại khi người giữ bị chia cắt (tối thiểu 5 cạnh).',
          'Kiểm soát tài nguyên & Thẻ phát triển: ngân hàng cạn loại nào thì không chia loại đó trong lượt; mỗi lượt tối đa 1 thẻ và cấm đánh thẻ vừa mua ở cùng lượt (trừ Victory Point cộng ẩn).',
          'Mở rộng 5–6 người: tự nâng lên bàn 30 hex (2 Sa mạc, 28 số) và bộ bài 34 Development Card (20 Knight, 5 VP, 3 Road Building, 3 Year of Plenty, 3 Monopoly).',
          'Pha số 7 an toàn: người > 7 thẻ bỏ đúng Math.floor(tổng / 2); nếu có người rớt mạng, autoDiscardForPlayer() bỏ ngẫu nhiên để bàn chuyển pha trơn tru.'
        ]
      },
      seafarers: {
        title: 'Catan: Seafarers (4 kịch bản) — Giao thông Biển & Sương mù',
        bullets: [
          'Đủ 4 kịch bản mốc thắng 12/13/14 điểm: Heading for New Shores (48 tọa độ axial), The Four Islands (13 VP), The Fog Islands và Through the Desert.',
          'Ràng buộc tuyến Đường ↔ Tàu: không cho nối thẳng cạnh Đường với Tàu nếu thiếu Nhà hoặc Thành phố của chính người chơi ngay tại đỉnh chuyển tiếp bờ biển.',
          'Di chuyển Tàu (validateShipMovement): mỗi lượt chỉ dời 1 tàu nằm ở đầu mút mở (isOpenShip), không bị Cướp Biển chặn, và kiểm tra lại tính liên thông sau khi nhấc tàu lên.',
          'Động lực vươn khơi: ô Sông Vàng (Gold Field) cho tự chọn tài nguyên từ ngân hàng; ô Sương mù tự mở ngẫu nhiên địa hình khi người chơi đặt tàu chạm tới.'
        ]
      },
      monopoly: {
        title: 'Cờ Tỷ Phú (40 ô) — Triệt tiêu bế tắc & Giữ nhịp cạnh tranh',
        bullets: [
          'Pha Đấu giá bắt buộc (AUCTION): người đáp xuống ô trống mà từ chối mua sẽ mở đấu giá toàn bàn từ $10, cập nhật người bỏ cuộc cho tới khi còn người trả cao nhất.',
          'Luật xây & bán đều chuẩn quốc tế: bắt buộc sở hữu trọn bộ màu, không có ô thế chấp trong bộ, và cấp nhà/khách sạn giữa các ô cùng nhóm màu lệch nhau tối đa 1.',
          'Quản trị dòng tiền & Thế chấp: chỉ cho thế chấp ô đất khi cả nhóm màu đã bán sạch nhà/khách sạn; ép thanh lý tài sản ở pha Nợ trước khi declareBankruptcy().',
          'Kiểm soát nhịp vào/ra Tù: tung đôi 3 lần liên tiếp vào thẳng Tù vì chạy quá tốc độ; ở Tù sang lượt thứ 3 không ra đôi buộc nộp $50 tiền phạt.'
        ]
      }
    },
    architecture: [
      {
        title: 'Zero-Leak PlayerView',
        detail: 'Hàm getPlayerView(viewerId) tách riêng JSON cho từng socket: chỉ thấy lá bài và Dev Card của mình, ẩn chi tiết tay đối thủ cho tới GAME_OVER.'
      },
      {
        title: 'Graph Traversal & Rules',
        detail: 'validateSettlementPlacement() giữ khoảng cách >= 2 cạnh; DFS backtracking xử lý nhánh, khép vòng và điểm chuyển Đường ↔ Tàu trên đảo.'
      },
      {
        title: 'Atomic Trade & Ports',
        detail: 'executePlayerTrade() xác minh lại số dư 2 bên ngay lúc khớp lệnh tránh race condition; getPlayerTradeRatios() tự giảm tỷ lệ cảng 4:1 → 3:1 → 2:1.'
      },
      {
        title: 'Socket Room Resilience',
        detail: 'Phòng mã 5 ký tự cấp sessionToken (16 bytes hex) để F5 nối lại đúng ghế, tự chuyển quyền host và khóa trùng màu khi nhiều người chọn.'
      }
    ],
    caseStudy: {
      title: 'Catan Online — Thiết kế Engine Luật & Multiplayer',
      subtitle: 'Node.js • Express • Socket.IO 4.8 • SVG • 67 / 67 Automated Tests (node:test)',
      repoUrl: 'https://github.com/hdang68/CantanByHdang',
      whatIDid: [
        'Tách engine thuần UI-free: toàn bộ luật Catan Classic, 4 kịch bản Seafarers và Cờ Tỷ Phú nằm riêng trong src/game/* và src/monopoly/* để test thẳng không cần trình duyệt.',
        'Lọc dữ liệu theo quyền nhìn (Information Hiding): getPlayerView() chỉ gửi số lượng thẻ trên tay và Dev Card chưa lật của đối thủ, chặn hoàn toàn soi payload qua DevTools.',
        'Khử sai số đồ thị & race condition: DFS backtracking cắt chuẩn ở công trình đối thủ/cảng chuyển tiếp; giao dịch người–người kiểm tra lại số dư nguyên tử ngay thời điểm Accept.',
        'Xử lý các điểm gãy thực tế của web game: sessionToken giữ trạng thái khi F5, thăng cấp host khi chủ phòng thoát, và autoDiscardForPlayer() giữ ván không treo ở pha số 7.',
        'Giao diện SVG đa kịch bản: dùng tọa độ Axial kết hợp @panzoom/panzoom cho phép kéo/zoom mượt bàn 30–48 hex kèm 28+ âm thanh phản hồi sự kiện.'
      ],
      notes: [
        '67 / 67 test trong 8 suite (board, engine, robber, seafarers, trade, monopoly, multiplayer, server) pass 100% sau 6.4s.',
        '15,729 dòng JS ở src/ + public/ và 1,864 dòng test tự động (node:test).',
        'Đóng gói script khởi chạy một chạm trên Windows qua Chay_Catan_Online.bat.'
      ],
      command: 'npm install && npm test && npm start'
    }
  },

  FEATURED_MODS: [
    {
      id: 'survivalextend',
      name: 'SurvivalExtend',
      subtitle: 'Sinh tồn theo 4 mùa, thân nhiệt, nguồn nước và 6 nhóm dinh dưỡng',
      repoUrl: 'https://github.com/hdang68/SurvivalExtend',
      icon: './assets/icons/survivalextend.png',
      metrics: { loc: '4,723', java: '53', mixins: '22', jar: 'survivalextend-1.0.0.jar' },
      designPillars: [
        { value: '4 Mùa', label: '28 ngày • Smoothstep' },
        { value: '5 Cấp', label: 'Chất lượng nước' },
        { value: '6 Nhóm', label: 'Dinh dưỡng chéo' }
      ],
      tags: ['Smoothstep Seasons', '3×3 Biome Temp', 'Đánh đổi giáp', 'Mất ngủ 4 tầng'],
      bullets: [
        '4 mùa (28 ngày/mùa): chuyển nhiệt mượt bằng smoothstep và quét trung bình biome 3×3 chunk.',
        'Nhiệt độ >30°C làm tụt nước nhanh hơn; >40°C khi chạy hoặc nhảy sẽ gây choáng (Nausea).',
        'Đốt chất theo thứ tự Fat → Carbs → Protein (<20 Carbs); phân cấp 5 loại nước sạch/bẩn.',
        'Giáp nặng trừ 1.5% tốc/điểm; thiếu ngủ 2–8 ngày phạt từ ảo thanh đến suy yếu.'
      ],
      screenshots: [
        { src: './assets/screenshots/survival-seasons-autumn.png', caption: 'Mùa thu đổi màu lá cây, Water Skin cầm tay cùng HUD nhiệt độ và độ khát' },
        { src: './assets/screenshots/survival-winter-freeze.png', caption: 'Mùa đông tuyết rơi kèm biểu tượng đóng băng và thanh khát khi thân nhiệt tụt' },
        { src: './assets/screenshots/survival-nutrition-hud.png', caption: 'Bảng 6 nhóm dinh dưỡng (Day 71) và bộ vật phẩm Water Skin, Plate, Climate Controller' },
        { src: './assets/screenshots/survival-table-food.png', caption: 'Món ăn đặt 3D trên đĩa (Plate) cùng Climate Controller bên lửa trại' }
      ],
      whatIDid: [
        'Chuẩn hóa logic nguồn nước ở WaterQualityHelper dùng chung cho uống tay và túi nước WaterSkin.',
        'Cân bằng vi khí hậu bằng ClimateControllerBlock và cây héo trái mùa WitheredCropBlock.',
        'Lưu dữ liệu đồ ăn ngoài mod bằng chuỗi ID tĩnh trong FoodNutritionManager tránh lỗi phụ thuộc cứng.'
      ],
      notes: [
        '53 file Java (4,723 dòng), 22 Mixin, 112 resource.',
        'Đã build sạch ./gradlew build và chạy trong modpack.'
      ],
      command: './gradlew build'
    },
    {
      id: 'villagermod',
      name: 'VillagerVjp',
      subtitle: 'Uy tín bất đối xứng, đối thoại 3 tầng JSON, Knight & trộn thuốc',
      repoUrl: 'https://github.com/hdang68/VillagerVjp',
      icon: './assets/icons/villagermod.png',
      metrics: { loc: '6,713', java: '50', mixins: '22', jar: 'villagervjp-1.0.0.jar' },
      designPillars: [
        { value: '-100..+100', label: 'Trần cày +50' },
        { value: '5 Cấp', label: 'Knight & Lance' },
        { value: 'Cộng hưởng', label: 'PotionMixer' }
      ],
      tags: ['Anti-Exploit', 'Thoại JSON', 'Guard AI', 'Potion Trade-off'],
      bullets: [
        'Uy tín -100..+100 khóa trần trade/diệt quái tại +50 và kẹp đáy lỗi vặt tại -49.',
        'Thoại tra theo Tình huống × Thiện cảm × Tính cách từ dialogue.json, hiện nổi 3D trên đầu.',
        'Nghề Knight (5 cấp LanceItem) giữ làng cùng Iron Golem; khóa trạm nghề bằng sáp (WaxedJobSite).',
        'PotionMixer nén bình 3D: tăng thời lượng thuốc duy trì nhưng giảm 1 cấp thuốc tức thời.'
      ],
      screenshots: [
        { src: './assets/screenshots/villager-knight-village.png', caption: 'Dân làng nghề Knight cưỡi ngựa cầm thương Lance cùng đồng đội giữ làng ven biển' },
        { src: './assets/screenshots/villager-flasks.png', caption: 'Bình thuốc 3D phát sáng đặt cạnh Brewing Stand và máng ăn gia súc Trough' },
        { src: './assets/screenshots/villager-trade-affinity.png', caption: 'Giao diện trade hiện biểu tượng House Affinity và giá đổi theo uy tín' },
        { src: './assets/screenshots/villager-dialogue.png', caption: 'Dân làng ngoại hình mới (Book-Hat Librarian) hiện thoại nổi 3D trên đầu' }
      ],
      whatIDid: [
        'Lưu uy tín riêng từng UUID người chơi qua VillagerDataAccessor và cập nhật giá trên MerchantScreenMixin.',
        'Xây dựng đội phòng thủ gồm Knight (5 cấp giáp/thương/ngựa) và Iron Golem lọc đánh nhầm.',
        'Thêm máng ăn TroughBlock và hành vi EatFromTroughGoal cho gia súc tự tìm ăn.'
      ],
      notes: [
        '50 file Java (6,713 dòng), 22 Mixin, 96 resource.',
        'Đã build sạch ./gradlew build và chạy trong modpack.'
      ],
      command: './gradlew build'
    }
  ],

  OTHER_MODS: [
    {
      id: 'birdy',
      name: 'Birdy',
      summary: '20+ loài qua SharedFish/Shellfish, cá sấu 2 phần có giãy thoát và đất phân 3 vụ.',
      repoUrl: 'https://github.com/hdang68/Birdy',
      icon: './assets/icons/birdy.png',
      metrics: { loc: '10,613', java: '123', mixins: '28', jar: 'birdy-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/birdy-custom-cattle.png', caption: 'Voi, hổ, sư tử, gấu xám, gà trống và bù nhìn Scarecrow trên bãi cỏ ven hồ' },
        { src: './assets/screenshots/birdy-crocodile-swamp.png', caption: 'Cá sấu 2 phần (CrocodilePartEntity) cùng đại bàng và cua trong đầm lầy ngập mặn' }
      ],
      whatIDid: [
        'Gom logic chung cho 9 loài cá (SharedFishEntity) và 4 giáp xác (ShellfishEntity).',
        'Cá sấu 2 phần ngoạm mục tiêu, mở gói tin C2S CrocodileEscapePayload để giãy thoát.',
        'Gia súc tạo RichFarmlandBlock đủ dưỡng chất cho đúng 3 vụ thu hoạch.'
      ],
      notes: ['123 file Java (10,613 dòng), 28 Mixin.'],
      command: './gradlew build'
    },
    {
      id: 'ready4war',
      name: 'Ready4War',
      summary: 'Cân bằng kéo xe theo Ngựa/Lừa/La, công thành đa khối và tương thích tàu VS2.',
      repoUrl: 'https://github.com/hdang68/Ready4War',
      icon: './assets/icons/ready4war.png',
      metrics: { loc: '4,932', java: '58', mixins: '3', jar: 'ready4war-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/ready4war-carriage-horses.png', caption: 'Cổng thành BigDoorCore, hàng rào chông, máy bắn đá, pháo và xe 2 ngựa chở đá' },
        { src: './assets/screenshots/ready4war-sailboat.png', caption: 'Thuyền buồm SailboatEntity cập bến gỗ bên pháo phòng thủ ven vịnh' }
      ],
      whatIDid: [
        'CarriagePhysics tính sức kéo riêng cho Ngựa/Lừa/La, nhân đôi khi kéo 2 con và bám dốc.',
        'ValkyrienSkiesCompat dùng Java Reflection đổi tọa độ Shipyard → World Space không cần phụ thuộc cứng.',
        'Quản lý cổng thành lớn qua khối lõi BigDoorCore kết hợp BigDoorDummy.'
      ],
      notes: ['58 file Java (4,932 dòng), 3 Mixin.'],
      command: './gradlew build'
    },
    {
      id: 'guardian',
      name: 'GuardianOfTheWorld',
      summary: 'Griffin 4 pha bay/đáp, Werewolf biến hình Ngày–Đêm và Centaur Boss Nộ Lửa.',
      repoUrl: 'https://github.com/hdang68/GuardianOfTheWorld',
      icon: './assets/icons/guardian.png',
      metrics: { loc: '4,199', java: '31', mixins: '0', jar: 'guardian-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/guardian-griffin.png', caption: 'Manticore, Centaur boss và Griffin tạo hình GeckoLib trên triền cỏ ban ngày' },
        { src: './assets/screenshots/guardian-werewolf.png', caption: 'Werewolf biến hình sói khổng lồ vào ban đêm dưới trăng tròn' }
      ],
      whatIDid: [
        'Griffin luân chuyển 4 trạng thái (GROUNDED ↔ TAKEOFF ↔ FLYING ↔ LANDING) giữa MobNavigation và BirdNavigation.',
        'Werewolf tách Dạng Người và Dạng Sói hút máu, cường hóa vào đêm Trăng Tròn.',
        'Centaur Boss (500 máu cơ bản, +200 mỗi người thêm) bật Nộ Lửa dưới 50% HP.'
      ],
      notes: ['31 file Java (4,199 dòng), 0 Mixin.'],
      command: './gradlew build'
    },
    {
      id: 'bloodmoon',
      name: 'BloodMoon',
      summary: 'Trăng Máu 10% vào Trăng Tròn: nhuộm đỏ thế giới, chặn ngủ, phá block và Sổ tay 3D.',
      repoUrl: 'https://github.com/hdang68/BloodMoon',
      icon: './assets/icons/bloodmoon.png',
      metrics: { loc: '3,551', java: '37', mixins: '11', jar: 'BloodmoonMod-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/bloodmoon-horde.png', caption: 'Bầu trời và nước giếng làng nhuộm đỏ cùng Mimic, Elite Skeleton, Ghoul và Elite Zombie' },
        { src: './assets/screenshots/bloodmoon-handbook.png', caption: 'Sổ tay Monster Handbook hiển thị model 3D và chỉ số từng quái vật' }
      ],
      whatIDid: [
        'Tính tỉ lệ 10% đêm Trăng Tròn cố định theo Seed + Ngày, chặn giường ngủ qua đêm.',
        'Thêm BloodMoonBreakBlockGoal chống chiến thuật núp tường và Mimic giả dạng người chơi.',
        'MonsterHandbook (kế thừa Spyglass) soi từ 50 block để mở khóa trang chỉ số 3D.'
      ],
      notes: ['37 file Java (3,551 dòng), 11 Mixin.'],
      command: './gradlew build'
    }
  ]
};
