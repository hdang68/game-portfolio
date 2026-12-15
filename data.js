window.PORTFOLIO_DATA = {
  PORTFOLIO_PROFILE: {
  formalName: 'Hai Dang',
  creativeHandle: 'Brynden',
  role: 'Game Systems & Multiplayer Developer',
  location: 'Việt Nam',
  stats: [
    { value: '7', label: 'Dự án hoàn thiện trọng tâm' },
    { value: '51,551', label: 'Dòng mã JS & Java đã kiểm chứng' },
    { value: '67 / 67', label: 'Automated tests pass (Catan Online)' },
    { value: '86', label: 'Mixin injectors trên Minecraft 1.21.1' }
  ]
  },
  CATAN_MODES: {
  classic: {
    title: 'Catan Classic (4 người & Mở rộng 5–6 người chơi)',
    bullets: [
      'Bản đồ lục giác chuẩn (19 hex) & bản đồ mở rộng 5–6 người (30 hex), sinh bản đồ ngẫu nhiên kiểm tra luật chống liền kề số đỏ 6/8.',
      'Đầy đủ luật chính thức: Setup 2 vòng xuôi/ngược, ngân hàng hữu hạn (Finite Bank Exhaustion), Longest Road tự tính lại khi bị cắt đường, Development Cards, giao dịch 1-bước và cảng 3:1 / 2:1.',
      'Pha Robber tự động kiểm tra discard làm tròn xuống khi giữ từ 8 lá trở lên và tự discard cho người ngắt kết nối để không treo phòng.'
    ]
  },
  seafarers: {
    title: 'Catan: Seafarers Expansion (4 Kịch bản)',
    bullets: [
      'Hỗ trợ 4 kịch bản độc lập: Heading for New Shores, The Four Islands, The Fog Islands và Through the Desert (mốc 12 / 13 / 14 điểm thắng).',
      'Bổ sung đóng & di chuyển tàu biển (Ship), tuyến phong tỏa biển, cướp biển (Pirate), ô Sông Vàng (Gold Field) và vùng sương mù tự lật khi mở đường.',
      'Tích hợp trọn vẹn vào cùng Engine & SVG Renderer mà không phá vỡ chế độ Classic.'
    ]
  },
  monopoly: {
    title: 'Cờ Tỷ Phú Quốc tế (MonopolyEngine — 40 ô)',
    bullets: [
      'State machine độc lập trong src/monopoly/engine.js (1,005 dòng) với đầy đủ bộ bài Cơ hội & Khí vận.',
      'Hỗ trợ mua bất động sản, đấu giá (Auction) khi từ chối mua, nhân đôi tiền thuê khi đủ bộ màu, xây nhà/khách sạn theo luật xây đều (Even Building Rule).',
      'Xử lý Đường sắt/Tiện ích, thế chấp/chuộc lại tài sản, cơ chế Ở tù (3 lần đôi, nộp phạt, thẻ ra tù) và quy trình xử lý nợ/phá sản.'
    ]
  }
  },
  CATAN_CASE_STUDY: {
  id: 'catan-online',
  title: 'Catan Online — Nền tảng Board Game Multiplayer Thời gian thực',
  subtitle: 'Node.js • Express • Socket.IO 4.8 • ES Modules SVG • node:test',
  badges: [
    { text: '67/67 Tests Pass', tone: 'emerald' },
    { text: '16,820 JS LOC', tone: 'amber' },
    { text: 'Server-Authoritative', tone: 'sky' }
  ],
  problem: [
    'Board game chiến thuật có nhiều pha chuyển trạng thái phức tạp (Setup, Discard khi đổ 7, Đấu giá, Trao đổi) rất dễ bị kẹt hoặc gian lận thông tin nếu để client giữ toàn bộ dữ liệu.',
    'Vận hành đồng thời Catan Classic, Seafarers (biển/sương mù) và Cờ Tỷ Phú trên cùng một hệ thống phòng chơi thời gian thực.'
  ],
  architecture: [
    'Tách Pure Game Engine (src/game/* và src/monopoly/*) độc lập 100% với DOM, SVG và Socket.IO để unit test chạy trực tiếp không cần trình duyệt.',
    'Lọc trạng thái từng người chơi tại server (getPlayerView) trước khi phát sóng qua Socket.IO.',
    'Quản lý vòng đời phòng: mã mời 5 ký tự, đổi màu, host migration khi chủ phòng rời, khôi phục phiên qua sessionToken.',
    'Render SVG vector thuần kết hợp @panzoom/panzoom và Web Audio soundEngine.js (28+ hiệu ứng âm thanh).'
  ],
  command: 'npm install && npm test && npm start',
  gallery: []
  },
  MINECRAFT_MODS: [
  {
    id: 'birdy',
    name: 'Birdy',
    tagline: 'Overhaul Hệ sinh thái Động vật, Gia cầm, Thủy sinh & Chăn nuôi',
    category: 'ecosystem',
    categoryLabel: 'Hệ sinh thái & AI',
    icon: './assets/icons/birdy.png',
    screenshots: [
      {
        src: './assets/screenshots/birdy-crocodile-swamp.png',
        caption: 'Cá sấu đa phần (CrocodilePartEntity) và động vật đầm lầy trong thế giới'
      },
      {
        src: './assets/screenshots/birdy-custom-cattle.png',
        caption: 'Đàn bò tùy biến giới tính và hành vi sinh sản bên bờ sông'
      }
    ],
    metrics: {
      javaFiles: '123',
      loc: '10,613',
      mixins: '28',
      resources: '272',
      jar: 'birdy-1.0.0.jar (~1.04 MB)'
    },
    tags: ['20+ Entities', 'Multipart Mob', 'Networking C2S', 'GeckoLib'],
    problem: [
      'Mở rộng hơn 20 loài sinh vật mới và cải tạo hành vi gia súc vanilla (giới tính, thoải mái, vòng đời gia cầm, phân bón đất trồng) nhưng vẫn phải gọn nhẹ, tránh trùng lặp code giữa các loài cá và chim.'
    ],
    architecture: [
      'Dùng lớp nền tái sử dụng SharedFishEntity cho 9 loài cá và ShellfishEntity cho 4 loài giáp xác.',
      'Thiết kế CrocodileEntity đa phần (CrocodilePartEntity) kèm gói tin CrocodileEscapePayload cho phép người chơi giãy thoát khi bị tóm.',
      'Xây dựng vòng tuần hoàn nông nghiệp: IPoopingMob thải phân bón tạo RichFarmlandBlock tiêu hao theo 3 vụ mùa khi thu hoạch.',
      '28 Mixin tùy biến sinh sản, giẫm đất, spawn động vật và cơ chế Sprint tiêu hao stamina cho ngựa (HorseSprintPayload + StaminaHudOverlay).'
    ],
    command: './gradlew build'
  },
  {
    id: 'villagermod',
    name: 'VillagerVjp',
    tagline: 'Overhaul Dân làng: Nghề Knight, Điểm Thiện cảm, Hội thoại JSON & Trộn thuốc',
    category: 'ecosystem',
    categoryLabel: 'Hệ sinh thái & AI',
    icon: './assets/icons/villagermod.png',
    screenshots: [
      {
        src: './assets/screenshots/villager-knight-village.png',
        caption: 'Dân làng nghề Knight với vũ khí riêng, trạm nghề phủ sáp và Iron Golem tùy chỉnh'
      },
      {
        src: './assets/screenshots/villager-flasks.png',
        caption: 'Đặt bình thuốc 3D (FlaskBlock / LargeFlaskItem) trực tiếp ra thế giới'
      }
    ],
    metrics: {
      javaFiles: '50',
      loc: '6,713',
      mixins: '22',
      resources: '96',
      jar: 'villagervjp-1.0.0.jar (~386 KB)'
    },
    tags: ['Affinity -100..+100', 'JSON Dialogue', 'PotionMixer', '22 Mixins'],
    problem: [
      'Dân làng mặc định thiếu chiều sâu tương tác xã hội và dễ bị khai thác điểm quan hệ bằng cách trade liên tục hoặc vô tình tụt thiện cảm quá sâu.'
    ],
    architecture: [
      'AffinityManager theo dõi điểm theo từng UUID người chơi (-100 đến +100, 5 cấp độ), chặn cày điểm trade/kill quái ở mức +50 và chặn lỗi vặt ở mức -49.',
      'DialogueManager nạp thoại từ assets/villagervjp/dialogue.json theo ngữ cảnh, mức thiện cảm và tính cách (Personality), hiển thị qua TextDisplayManager.',
      'Bổ sung nghề Knight (LanceItem, 5 tier skin), máng ăn gia súc (TroughBlock + EatFromTroughGoal) và PotionMixer cộng hưởng thời gian thuốc trong Large Flask.'
    ],
    command: './gradlew build'
  },
  {
    id: 'ready4war',
    name: 'Ready4War',
    tagline: 'Vũ khí Công thành, Xe ngựa, Thuyền buồm & Tương thích Valkyrien Skies 2',
    category: 'physics',
    categoryLabel: 'Networking & Physics',
    icon: './assets/icons/ready4war.png',
    screenshots: [
      {
        src: './assets/screenshots/ready4war-carriage-horses.png',
        caption: 'Xe ngựa kéo 2 ngựa (CarriageEntity) bám địa hình đồi núi và HUD sinh tồn'
      },
      {
        src: './assets/screenshots/ready4war-carriage-pov.png',
        caption: 'Góc nhìn thứ nhất khi điều khiển xe ngựa kéo qua địa hình dốc'
      }
    ],
    metrics: {
      javaFiles: '58',
      loc: '4,932',
      mixins: '3',
      resources: '52',
      jar: 'ready4war-1.0.0.jar (~286 KB)'
    },
    tags: ['VS2 Reflection Compat', 'Carriage Physics', 'Siege Weapons', 'GeckoLib'],
    problem: [
      'Đặt vũ khí công thành và phương tiện nhiều phần lên các con tàu vật lý của Valkyrien Skies 2 dễ gây lỗi tọa độ Ship-space vs World-space hoặc crash nếu không cài VS2.'
    ],
    architecture: [
      'ValkyrienSkiesCompat kiểm tra isModLoaded("valkyrienskies") và dùng Java Reflection tra cứu Ship trong Shipyard, lấy Yaw thực và biến đổi tọa độ Ship-to-World (soft dependency an toàn).',
      'CarriagePhysics + CarriageTerrainSampler tính lực kéo từ 1–2 ngựa/lừa/la và đồng bộ input C2S qua CarriageNetworking.',
      'Đầy đủ Pháo, Máy bắn đá, Thuyền buồm có kho chứa & bật/tắt buồm, Cổng thành đa khối (BigDoorCoreBlock/DummyBlock) và Hàng rào gai.'
    ],
    command: './gradlew build'
  },
  {
    id: 'survivalextend',
    name: 'SurvivalExtend',
    tagline: 'Sinh tồn Hardcore: 4 Mùa, Nhiệt độ, Độ khát, 6 Nhóm Dinh dưỡng & Khí hậu',
    category: 'physics',
    categoryLabel: 'Networking & Physics',
    icon: './assets/icons/survivalextend.png',
    screenshots: [
      {
        src: './assets/screenshots/survival-nutrition-hud.png',
        caption: 'Bảng 6 nhóm dinh dưỡng (Protein, Carbs, Fat, Fiber, Vitamins, Minerals) trong kho đồ'
      },
      {
        src: './assets/screenshots/survival-hud-climate.png',
        caption: 'HUD nhiệt độ 23°C và thanh độ khát đồng bộ qua Cardinal Components API'
      },
      {
        src: './assets/screenshots/survival-modpack-overlook.png',
        caption: 'Vận hành thực tế cùng mod Birdy trong modpack sinh tồn'
      }
    ],
    metrics: {
      javaFiles: '53',
      loc: '4,723',
      mixins: '22',
      resources: '112',
      jar: 'survivalextend-1.0.0.jar (~268 KB)'
    },
    tags: ['Cardinal Components', '4 Seasons', 'Water Quality', '23 Mixins'],
    problem: [
      'Đồng bộ ổn định nhiều chỉ số sinh tồn liên tục lên Player và tích hợp thực phẩm của mod khác (Birdy) mà không tạo hard-dependency gây lỗi khi chạy lẻ.'
    ],
    architecture: [
      'Sử dụng Cardinal Components API (temperature, thirst, nutrition) lưu trữ NBT và tự đồng bộ server-client.',
      'SeasonManager tính chu kỳ 4 mùa (28 ngày/mùa, 112 ngày/năm) bằng sóng hình thang, ảnh hưởng màu biome và héo cây trồng (WitheredCropBlock).',
      'FoodNutritionManager đăng ký thực phẩm bằng ID chuỗi tĩnh để tương thích an toàn với Birdy; WaterQualityHelper phân biệt nước ngọt/đầm lầy/biển và hỗ trợ đun sôi túi nước trên Campfire.'
    ],
    command: './gradlew build'
  },
  {
    id: 'guardian',
    name: 'GuardianOfTheWorld',
    tagline: 'Sinh vật Thần thoại với Custom Flight State Machine & Biến hình Ngày/Đêm',
    category: 'rendering',
    categoryLabel: 'AI & Rendering',
    icon: './assets/icons/guardian.png',
    screenshots: [
      {
        src: './assets/screenshots/guardian-griffin.png',
        caption: 'Griffin sử dụng model GeckoLib và AI bay lượn/đáp đất 4 trạng thái'
      }
    ],
    metrics: {
      javaFiles: '31',
      loc: '4,199',
      mixins: '0 (Pure API)',
      resources: '18',
      jar: 'guardian-1.0.0.jar (~212 KB)'
    },
    tags: ['Flight State Machine', 'Dual Navigation', 'GeckoLib', '4 Mythical Mobs'],
    problem: [
      'Sinh vật bay vanilla khó thể hiện chu trình tự nhiên giữa đi bộ mặt đất, cất cánh, lượn săn mồi, lao bổ xuống mục tiêu và hạ cánh.'
    ],
    architecture: [
      'GriffinEntity quản lý state machine 4 pha (GROUNDED, TAKEOFF, FLYING, LANDING), tự động chuyển đổi giữa MobNavigation và BirdNavigation cùng GriffinMoveControl.',
      'Chuỗi AI Goal chuyên biệt: TakeoffGoal, GriffinGlideGoal, GriffinSwoopGoal, LandGoal và GriffinAttackGoal.',
      'Bổ sung Werewolf biến hình dạng Người/Sói với mục tiêu chiến đấu & canh tác riêng, cùng Centaur (bắn cầu lửa) và Manticore.'
    ],
    command: './gradlew build'
  },
  {
    id: 'bloodmoon',
    name: 'BloodMoon',
    tagline: 'Sự kiện Đêm Trăng Máu: Shader/Render Mixin, Quái phá Block & Sổ tay Quái vật',
    category: 'rendering',
    categoryLabel: 'AI & Rendering',
    icon: './assets/icons/bloodmoon.png',
    screenshots: [],
    fallbackMixins: [
      'BackgroundRendererMixin',
      'WorldRendererMixin',
      'DimensionEffectsMixin',
      'BiomeColorsMixin',
      'BloodMoonBreakBlockGoal',
      'MonsterHandbookScreen'
    ],
    metrics: {
      javaFiles: '37',
      loc: '3,551',
      mixins: '11',
      resources: '21',
      jar: 'BloodmoonMod-1.0.0.jar (~171 KB)'
    },
    tags: ['Render Mixins', 'Event Director', 'Block-Break AI', 'Handbook GUI'],
    problem: [
      'Thay đổi đồng bộ bầu không khí (bầu trời, sương mù, màu nước/cỏ), khóa cơ chế ngủ qua đêm và tăng áp lực sinh tồn bằng quái vật phá tường theo cường độ đêm.'
    ],
    architecture: [
      'BloodMoonManager & BloodMoonSpawnHandler điều phối spawn theo intensity giữa đêm (tối đa 40 mob / bán kính 64 block), hỗ trợ lệnh /bloodmoon start | stop | status.',
      'Can thiệp pipeline render client qua BackgroundRendererMixin, WorldRendererMixin, DimensionEffectsMixin và BiomeColorsMixin; đồng bộ trạng thái ngay khi người chơi login (BloodMoonPayload).',
      '4 mob tinh nhuệ (EliteSkeleton, EliteZombie, Ghoul, Mimic) kèm GUI Sổ tay Quái vật (MonsterHandbookScreen) đồng bộ tiến trình qua S2C payload.'
    ],
    command: './gradlew build'
  }
]
};
