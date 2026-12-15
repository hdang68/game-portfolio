window.PORTFOLIO_DATA = {
  PROFILE: {
    name: 'Hai Dang',
    handle: 'Brynden',
    githubUrl: 'https://github.com/hdang68',
    stats: [
      { value: '3', label: 'Dự án chính' },
      { value: '28,256', label: 'Dòng code ở 3 dự án chính' },
      { value: '67 / 67', label: 'Test pass trên Catan Online' },
      { value: '4', label: 'Mod Minecraft phụ trợ khác' }
    ]
  },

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
        caption: 'Sảnh chờ tạo/vào phòng mã 5 ký tự, chọn game, random map, mở rộng 5–6 người và đổi màu'
      }
    ],
    modes: {
      classic: {
        title: 'Catan Classic (4 người & 5–6 người)',
        bullets: [
          'Bản đồ 19 hex chuẩn/ngẫu nhiên (không đặt số 6 và 8 cạnh nhau) và bản đồ 30 hex cho 5–6 người.',
          'Đủ luật gốc: setup 2 vòng, ngân hàng hữu hạn, Longest Road tự tính lại khi bị cắt đường, Development Cards, trade người chơi/cảng.',
          'Pha Robber tự bỏ bài cho người rớt mạng để cả phòng không bị kẹt lượt.'
        ]
      },
      seafarers: {
        title: 'Catan: Seafarers (4 kịch bản)',
        bullets: [
          'Chơi được 4 kịch bản: Heading for New Shores, The Four Islands, The Fog Islands, Through the Desert (mốc 12/13/14 điểm).',
          'Có đóng tàu, dời tàu, cướp biển Pirate, ô Sông Vàng và vùng sương mù tự mở khi khám phá.',
          'Dùng chung Socket.IO room và SVG renderer với bản Classic.'
        ]
      },
      monopoly: {
        title: 'Cờ Tỷ Phú (40 ô)',
        bullets: [
          'Engine riêng trong src/monopoly/engine.js (1,005 dòng), có bộ thẻ Cơ hội và Khí vận.',
          'Đủ luật mua đất, đấu giá nếu từ chối mua, nhân đôi tiền thuê khi đủ bộ màu, xây nhà/khách sạn đều tay.',
          'Xử lý Đường sắt/Tiện ích, thế chấp, ở tù (đôi 3 lần, nộp phạt, thẻ ra tù) và phá sản.'
        ]
      }
    },
    caseStudy: {
      title: 'Catan Online — Web Board Game Multiplayer',
      subtitle: 'Node.js • Express • Socket.IO 4.8 • SVG • 67/67 test (node:test)',
      repoUrl: 'https://github.com/hdang68/CantanByHdang',
      whatIDid: [
        'Tách toàn bộ luật chơi ra src/game/* và src/monopoly/*, không dính DOM hay Socket để viết unit test chạy thẳng trên Node.',
        'Lọc dữ liệu trước khi gửi xuống từng máy qua getPlayerView() để người chơi không soi được thẻ ẩn của đối thủ.',
        'Xử lý các tình huống hay hỏng khi chơi mạng: đổi host tự động khi chủ phòng thoát, F5 nối lại ván bằng sessionToken, tự động discard khi rớt mạng lúc ra 7.',
        'Vẽ bàn cờ SVG thuần kết hợp @panzoom/panzoom và 28+ file âm thanh.'
      ],
      notes: [
        '67/67 test unit & integration (board topology, luật Classic, 4 kịch bản Seafarers, Monopoly, Socket.IO reconnect) đều pass.',
        'Chạy local một chạm trên Windows qua Chay_Catan_Online.bat (tự mở link cloudflared cho bạn bè vào).'
      ],
      command: 'npm install && npm test && npm start'
    }
  },

  FEATURED_MODS: [
    {
      id: 'survivalextend',
      name: 'SurvivalExtend',
      subtitle: 'Sinh tồn 4 mùa, nhiệt độ, độ khát và 6 nhóm dinh dưỡng (Minecraft 1.21.1)',
      repoUrl: 'https://github.com/hdang68/SurvivalExtend',
      icon: './assets/icons/survivalextend.png',
      metrics: { loc: '4,723', java: '53', mixins: '22', jar: 'survivalextend-1.0.0.jar' },
      tags: ['Cardinal Components', '4 Mùa', 'Nhiệt độ & Khát', '6 Nhóm Dinh dưỡng'],
      bullets: [
        '4 mùa (28 ngày/mùa): đổi màu cỏ/lá, biến thiên nhiệt độ và làm cây trồng trái mùa bị héo (WitheredCropBlock).',
        'Nhiệt độ & Độ khát: nóng trên 40°C khi chạy/nhảy gây buồn nôn; nước sông/đầm lầy/biển có độ sạch khác nhau, đun sôi túi nước trên lửa trại.',
        '6 nhóm dinh dưỡng (Protein, Carbs, Fat, Fiber, Vitamins, Minerals): đồng bộ qua Cardinal Components và đọc sẵn đồ ăn mod Birdy bằng ID chuỗi.',
        'Khối ClimateControllerBlock (có GUI), thiếu ngủ (InsomniaManager), trọng lượng giáp và 13 món ăn đặt lên đĩa.'
      ],
      screenshots: [
        { src: './assets/screenshots/survival-seasons-autumn.png', caption: 'Mùa thu đổi màu lá cây, Water Skin cầm tay cùng HUD nhiệt độ và độ khát' },
        { src: './assets/screenshots/survival-winter-freeze.png', caption: 'Mùa đông tuyết rơi kèm biểu tượng đóng băng và thanh khát khi thân nhiệt tụt' },
        { src: './assets/screenshots/survival-nutrition-hud.png', caption: 'Bảng 6 nhóm dinh dưỡng (Day 71) và bộ vật phẩm Water Skin, Plate, Climate Controller' },
        { src: './assets/screenshots/survival-table-food.png', caption: 'Món ăn đặt 3D trên đĩa (Plate) cùng Climate Controller bên lửa trại' }
      ],
      whatIDid: [
        'Dùng Cardinal Components API (temperature, thirst, nutrition) để lưu NBT và tự đồng bộ server–client.',
        'Viết hàm smoothstep theo sóng hình thang trong SeasonManager để nhiệt độ chuyển tiếp mượt giữa 4 mùa.',
        'Đăng ký dữ liệu dinh dưỡng cho cá/thịt của mod Birdy bằng chuỗi ID tĩnh trong FoodNutritionManager nên chạy một mình không lỗi NullPointer.'
      ],
      notes: [
        '53 file Java (4,723 dòng), 22 file Mixin, 112 file resource.',
        'Đã build sạch ./gradlew build và đưa vào thư mục mod chơi thật.'
      ],
      command: './gradlew build'
    },
    {
      id: 'villagermod',
      name: 'VillagerVjp',
      subtitle: 'Nghề Knight, điểm thiện cảm, thoại JSON theo tính cách và trộn thuốc (Minecraft 1.21.1)',
      repoUrl: 'https://github.com/hdang68/VillagerVjp',
      icon: './assets/icons/villagermod.png',
      metrics: { loc: '6,713', java: '50', mixins: '22', jar: 'villagervjp-1.0.0.jar' },
      tags: ['Affinity -100..+100', 'Thoại JSON', 'Knight & Lance', 'PotionMixer'],
      bullets: [
        'Điểm thiện cảm (-100 đến +100, 5 bậc): lưu riêng theo từng UUID người chơi; chặn cày điểm trade quá +50 và không cho lỗi vặt kéo tụt xuống thù địch.',
        'Tính cách & Thoại JSON: đọc lời thoại từ assets/villagervjp/dialogue.json theo tình huống, thiện cảm và tính cách; hiện text nổi trên đầu dân làng.',
        'Nghề mới Knight cầm thương LanceItem với 5 cấp skin, kèm 11 icon tính chất riêng và tùy chỉnh Iron Golem.',
        'Trộn thuốc cộng hưởng (PotionMixer) trong Large Flask và đặt bình thuốc 3D ra đất (Shift + Click), thêm máng ăn gia súc (TroughBlock).'
      ],
      screenshots: [
        { src: './assets/screenshots/villager-knight-village.png', caption: 'Dân làng nghề Knight cưỡi ngựa cầm thương Lance cùng đồng đội giữ làng ven biển' },
        { src: './assets/screenshots/villager-flasks.png', caption: 'Bình thuốc 3D phát sáng đặt cạnh Brewing Stand và máng ăn gia súc Trough' },
        { src: './assets/screenshots/villager-trade-affinity.png', caption: 'Giao diện trade hiện biểu tượng House Affinity và giá đổi theo uy tín' },
        { src: './assets/screenshots/villager-dialogue.png', caption: 'Dân làng ngoại hình mới (Book-Hat Librarian) hiện thoại nổi 3D trên đầu' }
      ],
      whatIDid: [
        'Gắn dữ liệu thiện cảm và tài năng thẳng vào VillagerEntity qua VillagerDataAccessor, VillagerTalentAccessor và Mixin.',
        'Thiết kế quy tắc cân bằng trong PotionMixer: thuốc duy trì thời gian được nhân cộng hưởng khi pha trùng loại, còn thuốc tức thời bị giảm 1 cấp.',
        'Thêm WaxedJobSiteManager để giữ job site cố định và EatFromTroughGoal cho gia súc tự tìm ăn.'
      ],
      notes: [
        '50 file Java (6,713 dòng), 22 file Mixin, 96 file resource.',
        'Đã build sạch ./gradlew build và chạy trong modpack.'
      ],
      command: './gradlew build'
    }
  ],

  OTHER_MODS: [
    {
      id: 'birdy',
      name: 'Birdy',
      summary: 'Thêm 20+ loài chim/thú/cá, cá sấu 2 phần, vòng đời gà vịt và đất trồng giàu dinh dưỡng 3 vụ.',
      repoUrl: 'https://github.com/hdang68/Birdy',
      icon: './assets/icons/birdy.png',
      metrics: { loc: '10,613', java: '123', mixins: '28', jar: 'birdy-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/birdy-custom-cattle.png', caption: 'Voi, hổ, sư tử, gấu xám, gà trống và bù nhìn Scarecrow trên bãi cỏ ven hồ' },
        { src: './assets/screenshots/birdy-crocodile-swamp.png', caption: 'Cá sấu 2 phần (CrocodilePartEntity) cùng đại bàng và cua trong đầm lầy ngập mặn' }
      ],
      whatIDid: [
        'Gom 9 loài cá vào lớp chung SharedFishEntity và 4 giáp xác vào ShellfishEntity để đỡ lặp code.',
        'Thêm packet C2S CrocodileEscapePayload (giãy thoát khi bị cá sấu ngoạm) và HorseSprintPayload (stamina ngựa).',
        'Động vật thải phân bón thành RichFarmlandBlock, thu hoạch 3 vụ mới hết màu.'
      ],
      notes: ['123 file Java (10,613 dòng), 28 file Mixin, 272 file resource.'],
      command: './gradlew build'
    },
    {
      id: 'ready4war',
      name: 'Ready4War',
      summary: 'Pháo, máy bắn đá, cổng thành đa khối, xe ngựa kéo, thuyền buồm và tương thích Valkyrien Skies 2.',
      repoUrl: 'https://github.com/hdang68/Ready4War',
      icon: './assets/icons/ready4war.png',
      metrics: { loc: '4,932', java: '58', mixins: '3', jar: 'ready4war-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/ready4war-carriage-horses.png', caption: 'Cổng thành BigDoorCore, hàng rào chông, máy bắn đá, pháo và xe 2 ngựa chở đá' },
        { src: './assets/screenshots/ready4war-sailboat.png', caption: 'Thuyền buồm SailboatEntity cập bến gỗ bên pháo phòng thủ ven vịnh' }
      ],
      whatIDid: [
        'Viết ValkyrienSkiesCompat bằng Java Reflection để đổi tọa độ Ship-to-World khi đặt pháo lên tàu VS2, không cần cài kèm VS2 vẫn chạy bình thường.',
        'CarriagePhysics và CarriageTerrainSampler tính tốc độ theo loại ngựa/lừa/la kéo và bám độ dốc địa hình.'
      ],
      notes: ['58 file Java (4,932 dòng), 3 file Mixin.'],
      command: './gradlew build'
    },
    {
      id: 'guardian',
      name: 'GuardianOfTheWorld',
      summary: '4 quái thần thoại (Griffin bay 4 pha, Werewolf 2 dạng, Centaur, Manticore) dùng GeckoLib.',
      repoUrl: 'https://github.com/hdang68/GuardianOfTheWorld',
      icon: './assets/icons/guardian.png',
      metrics: { loc: '4,199', java: '31', mixins: '0', jar: 'guardian-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/guardian-griffin.png', caption: 'Manticore, Centaur boss và Griffin tạo hình GeckoLib trên triền cỏ ban ngày' },
        { src: './assets/screenshots/guardian-werewolf.png', caption: 'Werewolf biến hình sói khổng lồ vào ban đêm dưới trăng tròn' }
      ],
      whatIDid: [
        'GriffinEntity chuyển qua lại giữa MobNavigation và BirdNavigation theo 4 trạng thái GROUNDED, TAKEOFF, FLYING, LANDING.',
        'Werewolf tách riêng trạng thái Người và Sói kèm AI chiến đấu/canh tác riêng.'
      ],
      notes: ['31 file Java (4,199 dòng), không dùng Mixin.'],
      command: './gradlew build'
    },
    {
      id: 'bloodmoon',
      name: 'BloodMoon',
      summary: 'Sự kiện Đêm Trăng Máu: nhuộm đỏ bầu trời qua Mixin, chặn ngủ, quái đập block và Sổ tay Quái vật.',
      repoUrl: 'https://github.com/hdang68/BloodMoon',
      icon: './assets/icons/bloodmoon.png',
      metrics: { loc: '3,551', java: '37', mixins: '11', jar: 'BloodmoonMod-1.0.0.jar' },
      screenshots: [
        { src: './assets/screenshots/bloodmoon-horde.png', caption: 'Bầu trời và nước giếng làng nhuộm đỏ cùng Mimic, Elite Skeleton, Ghoul và Elite Zombie' },
        { src: './assets/screenshots/bloodmoon-handbook.png', caption: 'Sổ tay Monster Handbook hiển thị model 3D và chỉ số từng quái vật' }
      ],
      whatIDid: [
        'Can thiệp màu trời, sương mù và nước qua BackgroundRendererMixin, WorldRendererMixin, DimensionEffectsMixin.',
        'Quái có AI đập block (BloodMoonBreakBlockGoal), Sổ tay Quái vật đồng bộ theo người chơi qua payload S2C.'
      ],
      notes: ['37 file Java (3,551 dòng), 11 file Mixin.'],
      command: './gradlew build'
    }
  ]
};
