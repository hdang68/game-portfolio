window.PORTFOLIO_DATA = {
  PROFILE: {
    name: 'Hai Dang',
    handle: 'Brynden',
    githubUrl: 'https://github.com/hdang68',
    stats: [
      { value: '7', label: 'Dự án hoàn chỉnh', sub: '1 Web Game + 6 Minecraft 1.21.1 Mods' },
      { value: '3', label: 'Bộ luật Board Game', sub: 'Catan Classic, Seafarers & Cờ Tỷ Phú' },
      { value: '67 / 67', label: 'Rule Tests Pass', sub: 'Kiểm chứng luật & Socket (node:test)' },
      { value: '50,460', label: 'Dòng code Logic', sub: 'JS (Catan) & Java (6 Fabric Mods)' }
    ]
  },

  DESIGN_PILLARS: [
    {
      domain: 'Economy & Affinity • Anti-Exploit',
      title: 'Thang uy tín bất đối xứng & cân bằng pha thuốc',
      problem:
        'Hệ thống thiện cảm cộng dồn tuyến tính rất dễ bị spam giao dịch để đạt cấp tối đa, hoặc lỡ tay va chạm dân làng sẽ bị cả làng chuyển sang thù địch.',
      logic:
        'Thiết kế dải điểm -100..+100 (AffinityManager): khóa trần cày trade/diệt quái tại +50 (muốn lên Best Friend > 60 phải thắng Raid hoặc chữa Zombie), đồng thời chặn đáy lỗi vặt ở -49 dưới ngưỡng Hostile (<= -50). Pha thuốc trong PotionMixer thưởng cộng hưởng thời lượng nhưng giảm 1 bậc đối với hiệu ứng tức thời để tránh mất cân bằng.',
      project: 'Áp dụng trong VillagerVjp'
    },
    {
      domain: 'Survival Loop • Coupled Variables',
      title: 'Ràng buộc chéo giữa Mùa, Nhiệt độ, Nước & Dinh dưỡng',
      problem:
        'Các thanh nhu cầu sinh tồn hoạt động độc lập thường trở thành thao tác bấm cho đầy thanh số, không tạo ra áp lực ra quyết định cho người chơi.',
      logic:
        'Nối chuỗi phản hồi liên hoàn: thời tiết 4 mùa (28 ngày/mùa, chuyển giao bằng smoothstep) kết hợp trung bình 3×3 chunk biome đẩy thân nhiệt > 30°C làm tăng tốc độ khát, > 40°C chạy/nhảy gây choáng; giáp nặng tăng thủ nhưng trừ 1.5% tốc độ/điểm giáp; hụt Carbs (< 20) khiến cơ thể tự ăn mòn vào Protein.',
      project: 'Áp dụng trong SurvivalExtend'
    },
    {
      domain: 'Multiplayer State • Edge-Case Rules',
      title: 'Bảo mật thông tin ẩn & xử lý kẹt pha trên mạng',
      problem:
        'Board game multiplayer dễ vỡ trận bởi 3 điểm gãy: rò rỉ lá bài đối thủ qua JSON, người rớt mạng làm treo pha Robber, và tính sai Longest Road ở giao lộ phức tạp.',
      logic:
        'Tách toàn bộ luật vào engine thuần trên server và lọc riêng từng gói dữ liệu bằng getPlayerView(). Dùng DFS backtracking tính Longest Road có chặn tại công trình đối thủ và khóa nối Đường ↔ Tàu nếu chưa có nhà tại cảng giao; khi mất kết nối ở pha ra 7, hệ thống tự chạy autoDiscardForPlayer() để bàn chơi tiếp tục.',
      project: 'Áp dụng trong Catan Online'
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
        title: 'Catan Classic (4 người & 5–6 người) — Toàn vẹn luật gốc',
        bullets: [
          'Ngăn snowball từ bản đồ: sinh map ngẫu nhiên tự chặn hai số đỏ 6 và 8 đứng cạnh nhau; hỗ trợ bản đồ 30 hex khi bật chế độ 5–6 người.',
          'Tính đúng Longest Road bằng DFS không lặp cạnh: tự cắt tuyến tại đỉnh có công trình đối thủ và cập nhật lại người giữ danh hiệu (tối thiểu 5 cạnh).',
          'Giữ cân bằng kinh tế & chống treo ván: ngân hàng cạn tài nguyên nào thì tạm khóa chia loại đó; rớt mạng lúc ra số 7 tự bỏ một nửa số thẻ.'
        ]
      },
      seafarers: {
        title: 'Catan: Seafarers (4 kịch bản) — Giao thông Đường & Biển',
        bullets: [
          'Triển khai 4 kịch bản riêng (Heading for New Shores, The Four Islands, The Fog Islands, Through the Desert) với mốc thắng 12/13/14 điểm.',
          'Ràng buộc chuyển tiếp tuyến đi: DFS và rule builder bắt buộc có Nhà hoặc Thành phố của chính người chơi ngay tại giao điểm bờ biển mới được nối Đường với Tàu.',
          'Thêm động lực mở rộng: ô Sông Vàng cho chọn tài nguyên tùy ý và các ô Sương mù tự lật địa hình ngẫu nhiên khi tàu tiến vào.'
        ]
      },
      monopoly: {
        title: 'Cờ Tỷ Phú (40 ô) — Triệt tiêu bế tắc cuối ván',
        bullets: [
          'Chống giữ đất kéo dài: từ chối mua ô trống lập tức kích hoạt pha Đấu giá (AUCTION) cho toàn bộ bàn chơi trả giá.',
          'Ngăn tích điểm cục bộ: áp dụng luật xây đều & bán đều (chênh lệch cấp nhà giữa các lô cùng nhóm màu không vượt quá 1) và cấm thế chấp khi nhóm màu còn nhà/khách sạn.',
          'Đủ luật phạt tốc độ và dòng tiền: ra đôi 3 lần liên tiếp vào tù, ở tù đủ 3 lượt buộc nộp $50, quy trình gán nợ/bán nhà trước khi tuyên bố phá sản.'
        ]
      }
    },
    caseStudy: {
      title: 'Catan Online — Thiết kế Engine Luật & Multiplayer',
      subtitle: 'Server-Authoritative Rules • Node.js • Socket.IO 4.8 • 67/67 Rule Tests',
      repoUrl: 'https://github.com/hdang68/CantanByHdang',
      whatIDid: [
        'Kiến trúc tách luật: toàn bộ quy tắc Catan, Seafarers và Monopoly nằm thuần trong src/game/* và src/monopoly/*, không dính DOM hay Socket nên viết được 8 bộ test kiểm chứng độc lập trên Node.',
        'Ẩn thông tin đối thủ (Information Hiding): hàm getPlayerView() lọc bỏ danh sách Development Card chưa mở và chi tiết tài nguyên cầm tay của người khác trước khi phát qua Socket.IO.',
        'Xử lý sự cố mạng: dùng sessionToken để F5 nối lại đúng ghế, tự chuyển quyền host nếu chủ phòng rời đi và tự chạy autoDiscardForPlayer() khi có người ngắt kết nối giữa pha bỏ bài số 7.',
        'Đọc bảng rõ ràng: giao diện bàn cờ SVG kết hợp @panzoom/panzoom và 28+ hiệu ứng âm thanh phản hồi tức thì cho lượt xúc xắc, chia bài và giao dịch.'
      ],
      notes: [
        '67 / 67 unit & integration tests (board topology, rule Catan Classic, 4 kịch bản Seafarers, Monopoly, reconnect Socket.IO) đạt 100%.',
        '15,729 dòng JS ở tầng ứng dụng/engine và 1,864 dòng test tự động (node:test).',
        'Đóng gói script khởi chạy một chạm trên Windows qua Chay_Catan_Online.bat.'
      ],
      command: 'npm install && npm test && npm start'
    }
  },

  FEATURED_MODS: [
    {
      id: 'survivalextend',
      name: 'SurvivalExtend',
      subtitle: 'Vòng lặp sinh tồn đa biến: 4 mùa, thân nhiệt, nguồn nước & 6 nhóm dinh dưỡng',
      repoUrl: 'https://github.com/hdang68/SurvivalExtend',
      icon: './assets/icons/survivalextend.png',
      metrics: { loc: '4,723', java: '53', mixins: '22', jar: 'survivalextend-1.0.0.jar' },
      designPillars: [
        { value: '4 Mùa', label: '28 ngày • Smoothstep' },
        { value: '5 Cấp', label: 'Chất lượng nguồn nước' },
        { value: '6 Nhóm', label: 'Chuyển hóa dinh dưỡng' }
      ],
      tags: ['Feedback Loops', '3×3 Biome Temp', 'Đánh đổi giáp nặng', 'Mất ngủ 4 tầng'],
      bullets: [
        'Khí hậu chuyển tiếp có quán tính: dùng hàm sóng hình thang mượt hóa 6 ngày đầu và 7 ngày cuối mỗi mùa (chu kỳ 28 ngày/mùa), đồng thời lấy trung bình 3×3 chunk biome để tránh nhiệt độ nhảy giật ở ranh giới.',
        'Ràng buộc chéo Thân nhiệt ↔ Độ khát ↔ Hành vi: trời nắng trên 30°C rút ngắn chu kỳ tụt nước tuyến tính; vượt 40°C mà chạy hoặc nhảy sẽ gây choáng (Nausea), ép người chơi điều tiết nhịp di chuyển.',
        'Thứ tự đốt năng lượng 6 chất: vận động tiêu hao Fat trước, chuyển sang Carbs và chỉ cắn vào Protein khi Carbs < 20 — bắt buộc phối hợp thịt, tinh bột, rau quả thay vì spam một món.',
        'Đánh đổi trang bị & nghỉ ngơi: giáp càng nặng càng giảm tốc chạy (-1.5% mỗi điểm giáp); nhịn ngủ 2–8 ngày tăng dần từ ảo thanh (2 ngày), chậm (4 ngày), yếu tay (6 ngày) đến chóng mặt (8 ngày).'
      ],
      screenshots: [
        { src: './assets/screenshots/survival-seasons-autumn.png', caption: 'Mùa thu đổi màu lá cây, Water Skin cầm tay cùng HUD nhiệt độ và độ khát' },
        { src: './assets/screenshots/survival-winter-freeze.png', caption: 'Mùa đông tuyết rơi kèm biểu tượng đóng băng và thanh khát khi thân nhiệt tụt' },
        { src: './assets/screenshots/survival-nutrition-hud.png', caption: 'Bảng 6 nhóm dinh dưỡng (Day 71) và bộ vật phẩm Water Skin, Plate, Climate Controller' },
        { src: './assets/screenshots/survival-table-food.png', caption: 'Món ăn đặt 3D trên đĩa (Plate) cùng Climate Controller bên lửa trại' }
      ],
      whatIDid: [
        'Chuẩn hóa chất lượng nước dùng chung giữa uống tay và túi nước WaterSkin qua WaterQualityHelper (tươi / đầm lầy / nước biển / tinh khiết / sữa), gắn trực tiếp với hành động đun sôi trên lửa trại.',
        'Cho phép người chơi phá vỡ quy luật mùa cục bộ bằng ClimateControllerBlock và trân trọng tài nguyên nông nghiệp với trạng thái WitheredCropBlock khi trồng trái mùa/trái biome.',
        'Lưu dinh dưỡng món ăn ngoài mod (Birdy) bằng chuỗi ID tĩnh trong FoodNutritionManager nên mod chạy độc lập hay ghép modpack đều không dính lỗi tham chiếu chéo.',
        'Đồng bộ server–client toàn bộ chỉ số Temperature, Thirst và Nutrition qua Cardinal Components API.'
      ],
      notes: [
        '53 file Java (4,723 dòng), 22 file Mixin và 112 file tài nguyên.',
        'Đã build sạch ./gradlew build và tích hợp chạy thực tế cùng mod Birdy trong modpack.'
      ],
      command: './gradlew build'
    },
    {
      id: 'villagermod',
      name: 'VillagerVjp',
      subtitle: 'Kinh tế làng, thang uy tín bất đối xứng, đối thoại JSON & trộn thuốc cộng hưởng',
      repoUrl: 'https://github.com/hdang68/VillagerVjp',
      icon: './assets/icons/villagermod.png',
      metrics: { loc: '6,713', java: '50', mixins: '22', jar: 'villagervjp-1.0.0.jar' },
      designPillars: [
        { value: '-100..+100', label: 'Uy tín chặn cày +50' },
        { value: '5 Cấp', label: 'Nghề Knight & Lance' },
        { value: 'Cộng hưởng', label: 'Cân bằng PotionMixer' }
      ],
      tags: ['Anti-Exploit Cap', 'Thoại 3 tầng JSON', 'Guard AI', 'Potion Trade-off'],
      bullets: [
        'Khóa trần cày thiện cảm (+50): lặp lại giao dịch hay diệt quái vặt chỉ tăng tối đa đến +50; muốn lên Best Friend (> 60) bắt buộc phải cứu dân làng khỏi Raid hoặc chữa dân làng Zombie.',
        'Bảo vệ lỗi vặt khỏi phản tác dụng: lỡ phá lúa hoặc xô đẩy dân làng (MINOR_OFFENSE) bị chặn sàn ở mức -49 để tránh tình trạng cả làng bật Hostile oan uổng.',
        'Phản hồi xã hội không ngắt nhịp gameplay: tra lời thoại 3 tầng (Tình huống × Mức thiện cảm × Tính cách) từ dialogue.json và hiển thị nổi 3D ngay trên đầu dân làng.',
        'Cân bằng pha thuốc trong PotionMixer: nén nhiều bình vào Large Flask để tiết kiệm slot và đặt block 3D; thuốc duy trì tăng thời gian cộng hưởng, nhưng thuốc tức thời bị hạ 1 cấp để không phá game.'
      ],
      screenshots: [
        { src: './assets/screenshots/villager-knight-village.png', caption: 'Dân làng nghề Knight cưỡi ngựa cầm thương Lance cùng đồng đội giữ làng ven biển' },
        { src: './assets/screenshots/villager-flasks.png', caption: 'Bình thuốc 3D phát sáng đặt cạnh Brewing Stand và máng ăn gia súc Trough' },
        { src: './assets/screenshots/villager-trade-affinity.png', caption: 'Giao diện trade hiện biểu tượng House Affinity và giá đổi theo uy tín' },
        { src: './assets/screenshots/villager-dialogue.png', caption: 'Dân làng ngoại hình mới (Book-Hat Librarian) hiện thoại nổi 3D trên đầu' }
      ],
      whatIDid: [
        'Tái cấu trúc hệ thống giao dịch phụ thuộc uy tín từng người chơi (UUID riêng) thông qua VillagerDataAccessor và MerchantScreenMixin.',
        'Xây dựng tuyến phòng thủ tự chủ cho làng: nghề Knight lên tới 5 cấp trang bị LanceItem & ngựa chiến, đi cùng Iron Golem được lọc lỗi đánh nhầm người thân thiện.',
        'Thêm cơ chế WaxedJobSite cố định trạm nghề để người chơi quy hoạch làng không bị mất nghề, và TroughBlock giúp gia súc tự tìm máng ăn.'
      ],
      notes: [
        '50 file Java (6,713 dòng), 22 file Mixin và 96 file tài nguyên.',
        'Đã build sạch ./gradlew build và kiểm chứng đồng bộ trong modpack chơi thật.'
      ],
      command: './gradlew build'
    }
  ],

  OTHER_MODS: [
    {
      id: 'birdy',
      name: 'Birdy',
      summary: 'Hệ sinh thái 20+ loài với kế thừa SharedFish/Shellfish, cá sấu 2 phần kèm nhịp giãy thoát và chu trình đất màu 3 vụ.',
      repoUrl: 'https://github.com/hdang68/Birdy',
      icon: './assets/icons/birdy.png',
      metrics: { loc: '10,613', java: '123', mixins: '28', jar: 'birdy-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/birdy-custom-cattle.png', caption: 'Voi, hổ, sư tử, gấu xám, gà trống và bù nhìn Scarecrow trên bãi cỏ ven hồ' },
        { src: './assets/screenshots/birdy-crocodile-swamp.png', caption: 'Cá sấu 2 phần (CrocodilePartEntity) cùng đại bàng và cua trong đầm lầy ngập mặn' }
      ],
      whatIDid: [
        'Gom hành vi sinh học chung vào lớp cha SharedFishEntity (9 loài cá) và ShellfishEntity (4 loài giáp xác) để giữ codebase sạch khi mở rộng số lượng loài.',
        'Thiết kế tương tác thoát hiểm khi bị săn: cá sấu 2 phần thân ngoạm mục tiêu, buộc người chơi gửi gói tin C2S CrocodileEscapePayload để giãy thoát thay vì chịu chết thụ động.',
        'Tạo vòng lặp nông nghiệp tự nhiên: gia súc tạo phân bón thành RichFarmlandBlock, giới hạn dưỡng chất đúng 3 vụ thu hoạch (3 → 2 → 1 → đất thường).'
      ],
      notes: ['123 file Java (10,613 dòng), 28 file Mixin, 272 file tài nguyên.'],
      command: './gradlew build'
    },
    {
      id: 'ready4war',
      name: 'Ready4War',
      summary: 'Thiết kế cân bằng kéo xe theo giống thú (Ngựa/Lừa/La), công thành đa khối và tương thích tàu động Valkyrien Skies 2.',
      repoUrl: 'https://github.com/hdang68/Ready4War',
      icon: './assets/icons/ready4war.png',
      metrics: { loc: '4,932', java: '58', mixins: '3', jar: 'ready4war-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/ready4war-carriage-horses.png', caption: 'Cổng thành BigDoorCore, hàng rào chông, máy bắn đá, pháo và xe 2 ngựa chở đá' },
        { src: './assets/screenshots/ready4war-sailboat.png', caption: 'Thuyền buồm SailboatEntity cập bến gỗ bên pháo phòng thủ ven vịnh' }
      ],
      whatIDid: [
        'Cân bằng đặc tính phương tiện kéo trong CarriagePhysics: nhân đôi hệ số kéo khi đi cặp 2 con và phân biệt tỷ lệ kéo riêng giữa Ngựa, Lừa và La, kết hợp bám độ dốc địa hình.',
        'Giải bài toán tương thích chéo không cứng thư viện: viết ValkyrienSkiesCompat dùng Java Reflection (setAccessible) để đổi tọa độ Shipyard sang World Space khi đặt pháo lên tàu VS2 mà không ép người chơi cài kèm mod ngoài.',
        'Quản lý công trình lớn bằng khối lõi kết hợp khối phụ (BigDoorCore & BigDoorDummy) cho cổng thành và vũ khí công thành.'
      ],
      notes: ['58 file Java (4,932 dòng), 3 file Mixin.'],
      command: './gradlew build'
    },
    {
      id: 'guardian',
      name: 'GuardianOfTheWorld',
      summary: 'State machine bay 4 pha cho Griffin, vòng lặp biến hình Ngày–Đêm của Werewolf và Centaur Boss đa giai đoạn.',
      repoUrl: 'https://github.com/hdang68/GuardianOfTheWorld',
      icon: './assets/icons/guardian.png',
      metrics: { loc: '4,199', java: '31', mixins: '0', jar: 'guardian-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/guardian-griffin.png', caption: 'Manticore, Centaur boss và Griffin tạo hình GeckoLib trên triền cỏ ban ngày' },
        { src: './assets/screenshots/guardian-werewolf.png', caption: 'Werewolf biến hình sói khổng lồ vào ban đêm dưới trăng tròn' }
      ],
      whatIDid: [
        'Giải quyết vấn đề AI bay hay rơi hoặc kẹt đất bằng máy trạng thái 4 pha cho Griffin (GROUNDED ↔ TAKEOFF ↔ FLYING ↔ LANDING), luân chuyển giữa MobNavigation mặt đất và BirdNavigation trên không.',
        'Tạo nhịp chơi Ngày/Đêm cho Werewolf: tách hẳn thực thể Dạng Người (chiến đấu rìu/nỏ, làm nông) và Dạng Sói (hút máu hồi phục, tăng máu/sức mạnh đêm Trăng Tròn, chạy nhanh hơn khi máu thấp).',
        'Xây dựng Centaur Boss (500 máu cơ bản, tự scale +200 máu mỗi người chơi thêm) kích hoạt giai đoạn Nộ Lửa khi xuống dưới 50% HP.'
      ],
      notes: ['31 file Java (4,199 dòng), kiến trúc sạch không dùng Mixin.'],
      command: './gradlew build'
    },
    {
      id: 'bloodmoon',
      name: 'BloodMoon',
      summary: 'Sự kiện Đêm Trăng Máu xác suất 10% vào Trăng Tròn: chặn ngủ qua đêm, phá rào cản an toàn và Sổ tay phân tích quái vật.',
      repoUrl: 'https://github.com/hdang68/BloodMoon',
      icon: './assets/icons/bloodmoon.png',
      metrics: { loc: '3,551', java: '37', mixins: '11', jar: 'BloodmoonMod-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/bloodmoon-horde.png', caption: 'Bầu trời và nước giếng làng nhuộm đỏ cùng Mimic, Elite Skeleton, Ghoul và Elite Zombie' },
        { src: './assets/screenshots/bloodmoon-handbook.png', caption: 'Sổ tay Monster Handbook hiển thị model 3D và chỉ số từng quái vật' }
      ],
      whatIDid: [
        'Tăng áp lực sinh tồn ban đêm có kiểm soát: khóa xác suất theo Seed + Ngày (10% vào đêm Trăng Tròn để tránh trick thoát game roll lại), chặn đặt giường ngủ qua đêm.',
        'Chống chiến thuật núp trong nhà đất: bổ sung BloodMoonBreakBlockGoal để quái chủ động phá đường tiếp cận, kết hợp Mimic cải trang thành người chơi gây bất ngờ.',
        'Biến thông tin quái vật thành phần thưởng khám phá: dùng MonsterHandbook (kế thừa Spyglass) soi từ khoảng cách 50 block để mở khóa chỉ số Máu/Sát thương/Điểm yếu 3D.'
      ],
      notes: ['37 file Java (3,551 dòng), 11 file Mixin.'],
      command: './gradlew build'
    }
  ]
};
