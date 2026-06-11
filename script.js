const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const tabButtons = document.querySelectorAll(".tabs button");
const notices = document.querySelectorAll(".notice-list li");
const portraitButtons = document.querySelectorAll(".portraits button");
const heroName = document.querySelector("#heroName");
const heroDesc = document.querySelector("#heroDesc");
const heroImage = document.querySelector("#heroImage");
const heroCharacter = document.querySelector(".hero-character");
const heroRole = document.querySelector("#heroRole");
const heroDifficulty = document.querySelector("#heroDifficulty");
const roleIcon = document.querySelector("#roleIcon");
const heroDetailBtn = document.querySelector(".detail-btn");
const heroBg = document.querySelector(".hero-bg");
const heroBgImage = document.querySelector(".hero-bg img");
const sliderDots = document.querySelectorAll(".slider-dots button");

const roleIcons = {
  공격: "imges/Damage.svg",
  돌격: "imges/Tank.svg",
  지원: "imges/Support.svg",
};

const heroSlides = [
  {
    image: "imges/hero2.jpg?v=20260605-1412",
    alt: "오버워치 히어로 배경",
  },
  {
    image: "imges/hero3_1.jpg",
    alt: "오버워치 히어로 배경 3",
  },
  {
    image: "imges/hero4.jpg",
    alt: "오버워치 히어로 배경 4",
  },
  {
    image: "imges/hero5.jpg",
    alt: "오버워치 히어로 배경 5",
  },
];

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const resetToHeader = () => {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  window.scrollTo(0, 0);
};

resetToHeader();
window.addEventListener("DOMContentLoaded", resetToHeader);
window.addEventListener("load", resetToHeader);
window.addEventListener("pageshow", resetToHeader);

const heroes = {
  tracer: {
    name: "트레이서",
    role: "공격",
    difficulty: "고급",
    desc: "시간을 누비는 모험가. 트레이서는 자신의 시간을 자유자재로 조작하며 전장을 누빕니다.",
    image: "imges/트레이서.png",
    url: "https://overwatch.blizzard.com/ko-kr/heroes/tracer/",
  },
  genji: {
    name: "겐지",
    role: "공격",
    difficulty: "고급",
    desc: "사이보그 닌자. 빠른 기동성과 날카로운 검술로 적의 빈틈을 파고듭니다.",
    image: "imges/겐지.png",
    url: "https://overwatch.blizzard.com/ko-kr/heroes/genji/",
  },
  mercy: {
    name: "메르시",
    role: "지원",
    difficulty: "초급",
    desc: "아군을 치유하고 전장에 다시 세우는 지원가입니다.",
    image: "imges/메르시.png",
    url: "https://overwatch.blizzard.com/ko-kr/heroes/mercy/",
  },
  ashe: {
    name: "애쉬",
    role: "공격",
    difficulty: "중급",
    desc: "정확한 사격과 폭발적인 전투 운영으로 거리를 장악합니다.",
    image: "imges/애쉬.png",
    url: "https://overwatch.blizzard.com/ko-kr/heroes/ashe/",
  },
  dva: {
    name: "D.Va",
    role: "돌격",
    difficulty: "중급",
    desc: "기동성 높은 메카를 조종하며 팀의 전선을 지켜냅니다.",
    image: "imges/디바.png",
    url: "https://overwatch.blizzard.com/ko-kr/heroes/dva/",
  },
  reaper: {
    name: "리퍼",
    role: "공격",
    difficulty: "초급",
    desc: "근거리에서 강력한 화력으로 전장을 압박합니다.",
    image: "imges/리퍼.png",
    url: "https://overwatch.blizzard.com/ko-kr/heroes/reaper/",
  },
  sombra: {
    name: "솜브라",
    role: "공격",
    difficulty: "고급",
    desc: "해킹과 은신을 활용해 적의 계획을 흔드는 침투 전문가입니다.",
    image: "imges/솜브라.png",
    url: "https://overwatch.blizzard.com/ko-kr/heroes/sombra/",
  },
};

const profileWrap = document.querySelector(".profile-wrap");
const profileBtn = document.querySelector(".profile-btn");
const searchWrap = document.querySelector(".search-wrap");
const searchBtn = document.querySelector(".search-wrap .icon-btn");
const searchInput = document.querySelector(".search-field input");
let selectedHero = heroes.genji;

const updateHeroDetailButton = (hero) => {
  selectedHero = hero || selectedHero;
  if (heroDetailBtn && selectedHero?.url) {
    heroDetailBtn.setAttribute("aria-label", `${selectedHero.name} 상세정보 보기`);
  }
};

updateHeroDetailButton(selectedHero);

profileBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  searchWrap?.classList.remove("open");
  const isOpen = profileWrap.classList.toggle("open");
  profileBtn.setAttribute("aria-expanded", String(isOpen));
});

searchBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  profileWrap?.classList.remove("open");
  const isOpen = searchWrap.classList.toggle("open");
  searchBtn.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    window.setTimeout(() => searchInput?.focus(), 200);
  }
});

searchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
  }
});

document.addEventListener("click", (event) => {
  if (profileWrap && !profileWrap.contains(event.target)) {
    profileWrap.classList.remove("open");
    profileBtn?.setAttribute("aria-expanded", "false");
  }

  if (searchWrap && !searchWrap.contains(event.target)) {
    searchWrap.classList.remove("open");
    searchBtn?.setAttribute("aria-expanded", "false");
  }
});

const heroCharacterArea = document.querySelector(".hero-character");

heroCharacterArea?.addEventListener("mousemove", (event) => {
  const rect = heroCharacterArea.getBoundingClientRect();
  const ratioX = (event.clientX - rect.left) / rect.width - 0.5;
  const ratioY = (event.clientY - rect.top) / rect.height - 0.5;
  heroCharacterArea.style.setProperty("--tilt-x", `${ratioX * 22}px`);
  heroCharacterArea.style.setProperty("--tilt-y", `${ratioY * 16}px`);
});

heroCharacterArea?.addEventListener("mouseleave", () => {
  heroCharacterArea.style.setProperty("--tilt-x", "0px");
  heroCharacterArea.style.setProperty("--tilt-y", "0px");
});

document.querySelectorAll('a.play-btn[href="#join"]').forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
  });
});

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("#")) {
      event.preventDefault();
    }

    body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

sliderDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    const slide = heroSlides[index];
    if (!slide || !heroBgImage || dot.classList.contains("active")) return;

    sliderDots.forEach((item) => item.classList.remove("active"));
    dot.classList.add("active");
    heroBg?.classList.add("is-changing");

    window.setTimeout(() => {
      heroBgImage.src = slide.image;
      heroBgImage.alt = slide.alt;
      window.requestAnimationFrame(() => {
        heroBg?.classList.remove("is-changing");
      });
    }, 160);
  });
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    tabButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    notices.forEach((notice) => {
      notice.hidden = filter !== "all" && notice.dataset.type !== filter;
    });
  });
});

const revealTargets = document.querySelectorAll(
  ".news-section, .heroes-section, .media-patch, .season-section, .join-section, .footer"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealTargets.forEach((el) => revealObserver.observe(el));

const mediaGrid = document.querySelector("#mediaGrid");
const mediaDots = document.querySelectorAll("#mediaDots button");

const mediaPages = [
  [
    {
      title: "잿더미 속에서",
      type: "만화",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt48f5d2b0ba3e0c40/69af085ffa418b0008e96018/From_the_Ashes.png",
    },
    {
      title: "저주를 깨는 자",
      type: "만화",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltd25792a780be3708/699faf2f02e69d3e12f10807/Cursebreaker.png",
    },
    {
      title: "프로젝트: 제트팩 캣",
      type: "만화",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltf0a2e3b65e0cba57/698d237502e69d5313f100c5/Jetpack_Katt.png",
    },
    {
      title: "다른 삶",
      type: "만화",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt2d924ee8a65ccda2/698bb4e62ef56816b3444e0a/Another_Life.png",
    },
  ],
  [
    {
      title: "생존자의 흔적",
      type: "단편 소설",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt55d2185d5a77a346/690aaa2637ded43aabe74df5/Juno_Thumbnail.png",
    },
    {
      title: "아틀라스 뉴스 보도",
      type: "단편 소설",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt4878030be96bed50/68f91c409876fe725c8ac60f/Sojourn_Thumbnail.png",
    },
    {
      title: "미래의 잔영",
      type: "단편 소설",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt89cebcbe212e4ea8/6838ae11931b410bbb0e8eb4/Pride_Thumbnail.png",
    },
    {
      title: "행운아",
      type: "단편 소설",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt40d32cfdbfe59a87/668ef545ab43fc83f148b81b/Soldier_Lucky_Thumbnail.jpg",
    },
  ],
  [
    {
      title: "오버워치 오리지널 사운드트랙",
      type: "음악",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt3349b8912464653f/6827cc51e9dfebf3efc93d4f/Original_Soundtrack.png",
    },
    {
      title: "영웅 및 악당",
      type: "음악",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt2ff1a0e3dcbcec47/6827cc2de9dfeb6170c93d4b/Heroes_&_Villains.png",
    },
    {
      title: "단편 애니메이션",
      type: "음악",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltaa112bf527273f84/6827cc06d5acb5f52c2501a5/Animated_Shorts.png",
    },
    {
      title: "도시 및 국가",
      type: "음악",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt2da6a7239e2aecc1/6827cbd3744b3b47c4fd7698/Cities_&_Countries.png",
    },
  ],
  [
    {
      title: "소전",
      type: "이미지",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltb83de62b2a0ccb48/62298ac8e47e3d2eff2101c2/sojourn_screenshot_01-thumb.png",
    },
    {
      title: "소전",
      type: "이미지",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltd6f931858ca013ba/62298ac891f4232f0085d402/sojourn_screenshot_02-thumb.png",
    },
    {
      title: "뉴 퀸 스트리트",
      type: "이미지",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt702c5a0a442b5d69/62298ab6e47e3d2eff2101be/new-queen-street_screenshot_01_thumb.png",
    },
    {
      title: "뉴 퀸 스트리트",
      type: "이미지",
      image: "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt382fc3e900c56a68/62298ab6a6bb9250d3e4501d/new-queen-street_screenshot_02_thumb.png",
    },
  ],
  [
    {
      title: "남다른 능력",
      type: "동영상",
      image: "https://i.ytimg.com/vi/Hvut25Fo1p4/hqdefault.jpg",
      link: "https://www.youtube.com/watch?v=Hvut25Fo1p4",
    },
    {
      title: "갈림목",
      type: "동영상",
      image: "https://i.ytimg.com/vi/mfyWu2Q8FQk/hqdefault.jpg",
      link: "https://www.youtube.com/watch?v=mfyWu2Q8FQk",
    },
    {
      title: "더 높이",
      type: "동영상",
      image: "https://i.ytimg.com/vi/IRgB_8X5h_I/hqdefault.jpg",
      link: "https://www.youtube.com/watch?v=IRgB_8X5h_I",
    },
    {
      title: "2시즌: 정상 출시 트레일러",
      type: "동영상",
      image: "https://i.ytimg.com/vi/dk1TvcNapzA/hqdefault.jpg",
      link: "https://www.youtube.com/watch?v=dk1TvcNapzA",
    },
  ],
];

const renderMediaPage = (pageIndex) => {
  if (!mediaGrid || !mediaPages[pageIndex]) return;

  mediaGrid.classList.add("is-fading");

  window.setTimeout(() => {
    mediaGrid.innerHTML = mediaPages[pageIndex]
      .map(
        (item) => `
          <article${item.link ? ` class="has-link" data-link="${item.link}"` : ""}>
            <div class="image-slot media-thumb has-image">
              <img src="${item.image}" alt="${item.title}" loading="lazy" />
            </div>
            <h3>${item.title}</h3>
            <time>${item.type}</time>
          </article>`
      )
      .join("");

    mediaGrid.querySelectorAll("article.has-link").forEach((card) => {
      card.addEventListener("click", () => {
        window.open(card.dataset.link, "_blank", "noopener");
      });
    });

    window.requestAnimationFrame(() => {
      mediaGrid.classList.remove("is-fading");
    });
  }, 180);
};

mediaDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    if (dot.classList.contains("active")) return;
    mediaDots.forEach((item) => item.classList.remove("active"));
    dot.classList.add("active");
    renderMediaPage(Number(dot.dataset.page));
  });
});

portraitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const hero = heroes[button.dataset.hero];
    if (!hero) return;

    portraitButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    if (hero.image && heroImage) {
      heroCharacter?.classList.add("is-changing");

      window.setTimeout(() => {
        heroName.textContent = hero.name;
        heroDesc.textContent = hero.desc;
        heroRole.textContent = hero.role;
        heroDifficulty.textContent = hero.difficulty;
        heroImage.src = hero.image;
        heroImage.alt = `${hero.name} 영웅 이미지`;
        roleIcon.src = roleIcons[hero.role] || roleIcons["공격"];
        roleIcon.alt = `${hero.role} 아이콘`;
        updateHeroDetailButton(hero);

        window.requestAnimationFrame(() => {
          heroCharacter?.classList.remove("is-changing");
        });
      }, 140);
    } else {
      heroName.textContent = hero.name;
      heroDesc.textContent = hero.desc;
      heroRole.textContent = hero.role;
      heroDifficulty.textContent = hero.difficulty;
      roleIcon.src = roleIcons[hero.role] || roleIcons["공격"];
      roleIcon.alt = `${hero.role} 아이콘`;
      updateHeroDetailButton(hero);
    }
  });
});

heroDetailBtn?.addEventListener("click", () => {
  if (selectedHero?.url) {
    window.open(selectedHero.url, "_blank", "noopener");
  }
});

const heroRoleFilter = document.querySelector("#heroRoleFilter");
const heroModeFilter = document.querySelector("#heroModeFilter");
const heroGalleryCards = document.querySelectorAll(".gallery-hero-card");
const heroGalleryDesc = document.querySelector("#heroGalleryDesc");

const heroGalleryDescriptions = {
  all: "오버워치에는 독특한 개성과 배경 이야기를 지닌 다양한 영웅이 있습니다. 오버워치의 모든 영웅을 만나보십시오.",
  damage: "공격 영웅은 다양한 장비와 능력, 플레이 스타일로 적을 찾아내 교전을 벌이고 제거합니다.",
  sharpshooter: "명사수: 치명타 적중 시 이동 기술 재사용 대기시간이 감소합니다.",
  recon: "수색가: 생명력 절반 미만인 적에게 피해를 주면 적이 드러납니다.",
  specialist: "전문가: 적을 처치하면 잠깐 동안 재장전 속도가 증가합니다.",
  flanker: "측면 공격가: 생명력 팩으로 생명력을 더 회복합니다.",
  support: "지원 영웅은 치유, 방어막 부여, 공격력 증가, 적 비활성화 등의 효과로 아군을 보조합니다.",
  survivor: "생존왕: 이동 기술을 사용하면 생명력 지속 재생이 발동합니다.",
  medic: "의무관: 무기로 아군을 치유하면 자신도 치유합니다.",
  tactician: "전술가: 추가 궁극기 충전을 유지합니다.",
  tank: "돌격 영웅은 피해를 흡수하고, 요새화된 지점을 부숴 버리며 아군의 선두에 섭니다.",
  stalwart: "강건한 자: 밀쳐내기 및 감속에 저항력을 얻습니다.",
  initiator: "개시자: 특정 이동 기술을 사용한 후 지속 치유를 얻습니다.",
  bruiser: "투사: 치명타 저항력을 얻고, 생명력이 절반 미만일 시 더 빨리 이동합니다.",
};

const applyHeroGalleryFilters = () => {
  const roleValue = heroRoleFilter?.value || "all";
  const modeValue = heroModeFilter?.value || "quick";
  const primaryRoles = ["damage", "support", "tank"];

  heroGalleryCards.forEach((card) => {
    const matchesRole =
      roleValue === "all" ||
      card.dataset.role === roleValue ||
      (!primaryRoles.includes(roleValue) && card.dataset.subrole === roleValue);
    const matchesMode = modeValue !== "stadium" || card.dataset.stadium === "true";

    card.classList.toggle("is-hidden", !matchesRole || !matchesMode);
  });

  if (heroGalleryDesc) {
    heroGalleryDesc.textContent = heroGalleryDescriptions[roleValue] || heroGalleryDescriptions.all;
  }
};

heroRoleFilter?.addEventListener("change", applyHeroGalleryFilters);
heroModeFilter?.addEventListener("change", applyHeroGalleryFilters);
applyHeroGalleryFilters();
