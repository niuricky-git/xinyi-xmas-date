/* ==========================================================================
   Xinyi Christmas Date — Interactive Map & Plan Switcher
   ========================================================================== */

(function () {
  "use strict";

  const XINYI_STOPS = [
    {
      num: 1,
      time: "12:00–14:40",
      name: "台北 101 購物中心",
      note: "午餐＋4F 魔法動物城堡＆1F 史努比燈飾",
      lat: 25.0336,
      lng: 121.5647,
      mapsQuery: "Taipei 101",
      type: "walk",
    },
    {
      num: 2,
      time: "14:50–15:40",
      name: "BELLAVITA 寶麗廣塲",
      note: "1F 中庭《耶誕魔法工坊》3 層樓紅外套",
      lat: 25.0397,
      lng: 121.5678,
      mapsQuery: "BELLAVITA Taipei",
      type: "walk",
    },
    {
      num: 3,
      time: "16:30–16:50",
      name: "新光三越信義 A8",
      note: "CHANEL 雪境假期雪屋",
      lat: 25.0383,
      lng: 121.5666,
      mapsQuery: "Shin Kong Mitsukoshi Taipei Xinyi Place A8",
      type: "walk",
    },
    {
      num: 4,
      time: "16:50–17:40",
      name: "新光三越信義 A11",
      note: "20 米香檳金主樹・17:00／17:30 飄雪秀",
      lat: 25.0362,
      lng: 121.5669,
      mapsQuery: "Shin Kong Mitsukoshi Taipei Xinyi Place A11",
      type: "walk",
    },
    {
      num: 5,
      time: "17:50–18:35",
      name: "統一時代百貨 2F 夢廣場",
      note: "奇幻布拉格主樹・18:00 整點燈光秀（18:35 搭藍線赴約）",
      lat: 25.0405,
      lng: 121.5648,
      mapsQuery: "Uni-President Department Store Taipei",
      type: "walk",
    },
  ];

  const HUZHOU_STOP = {
    num: 7,
    time: "約 22:30–23:00",
    name: "捷運葫洲站（文湖線）",
    note: "完美收尾，從容抵達",
    lat: 25.0728,
    lng: 121.6074,
    mapsQuery: "MRT Huzhou Station, Taipei",
    type: "end",
  };

  const BAR_PLANS = {
    dtown: {
      id: "dtown",
      shortName: "D Town 19:00",
      fullName: "D Town by A Train",
      badge: "✓ 已訂位 19:00",
      time: "19:00–22:00（已訂位・2 位）",
      lat: 25.0419,
      lng: 121.5453,
      mapsQuery: "D Town by A Train, Taipei",
      note: "已訂位 19:00（2 位，保留至 19:10）・忠孝復興 4 號出口 1 分鐘",
      departTime: "22:00–22:30",
      mrtDuration: "約 23 分鐘",
      arriveTime: "22:30–23:00",
      returnTitle: "忠孝復興站 → 文湖線直達 11 站",
      returnDetail:
        "19:00 入座限時 3 小時剛好微醺到 22:00！喝完下樓免轉車直接搭文湖線，22:00 離場約 22:28 到葫洲（還有半小時充裕餘裕散步或續聊，最晚 22:30 出發仍可 23:00 準時抵達）。",
      fullMapUrl:
        "https://www.google.com/maps/dir/?api=1&origin=Taipei+101&waypoints=BELLAVITA+Taipei%7CShin+Kong+Mitsukoshi+Taipei+Xinyi+Place+A8%7CShin+Kong+Mitsukoshi+Taipei+Xinyi+Place+A11%7CUni-President+Department+Store+Taipei%7CD+Town+by+A+Train%2C+Taipei&destination=MRT+Huzhou+Station%2C+Taipei&travelmode=walking",
      toBarTransitUrl:
        "https://www.google.com/maps/dir/?api=1&origin=Uni-President+Department+Store+Taipei&destination=D+Town+by+A+Train%2C+Taipei&travelmode=transit",
      toHuzhouTransitUrl:
        "https://www.google.com/maps/dir/?api=1&origin=D+Town+by+A+Train%2C+Taipei&destination=MRT+Huzhou+Station%2C+Taipei&travelmode=transit",
    },
    fgallery: {
      id: "fgallery",
      shortName: "F Gallery",
      fullName: "F Gallery by A Train",
      badge: "備案 1",
      time: "20:00–22:20",
      lat: 25.0518,
      lng: 121.5458,
      mapsQuery: "F Gallery by A Train, Taipei",
      note: "南京復興站 5 號出口 1 分鐘・極暗復古沙發",
      departTime: "22:25",
      mrtDuration: "約 21 分鐘",
      arriveTime: "22:50–22:55",
      returnTitle: "南京復興站 → 文湖線直達 10 站（最快）",
      returnDetail:
        "F Gallery 就在南京復興站 5 號出口旁，是三個方案中離葫洲站最近的一站，下樓直達 10 站僅 21 分鐘，時間最充裕。",
      fullMapUrl:
        "https://www.google.com/maps/dir/?api=1&origin=Taipei+101&waypoints=BELLAVITA+Taipei%7CShin+Kong+Mitsukoshi+Taipei+Xinyi+Place+A8%7CShin+Kong+Mitsukoshi+Taipei+Xinyi+Place+A11%7CUni-President+Department+Store+Taipei%7CF+Gallery+by+A+Train%2C+Taipei&destination=MRT+Huzhou+Station%2C+Taipei&travelmode=walking",
      toBarTransitUrl:
        "https://www.google.com/maps/dir/?api=1&origin=Uni-President+Department+Store+Taipei&destination=F+Gallery+by+A+Train%2C+Taipei&travelmode=transit",
      toHuzhouTransitUrl:
        "https://www.google.com/maps/dir/?api=1&origin=F+Gallery+by+A+Train%2C+Taipei&destination=MRT+Huzhou+Station%2C+Taipei&travelmode=transit",
    },
    usquare: {
      id: "usquare",
      shortName: "U Square",
      fullName: "U Square by A Train",
      badge: "備案 2",
      time: "19:15–22:15",
      lat: 25.0322,
      lng: 121.5578,
      mapsQuery: "U Square by A Train, Taipei",
      note: "光復南路 1F・離信義區＆六張犁最近",
      departTime: "22:15",
      mrtDuration: "約 29 分鐘",
      arriveTime: "22:55–23:00",
      returnTitle: "六張犁站 → 文湖線直達 14 站",
      returnDetail:
        "從 U Square 步行 10 分鐘（或搭計程車 3 分鐘）即可抵文湖線六張犁站，22:15 離場直達葫洲站剛好在 23:00 前抵達。",
      fullMapUrl:
        "https://www.google.com/maps/dir/?api=1&origin=Taipei+101&waypoints=BELLAVITA+Taipei%7CShin+Kong+Mitsukoshi+Taipei+Xinyi+Place+A8%7CShin+Kong+Mitsukoshi+Taipei+Xinyi+Place+A11%7CUni-President+Department+Store+Taipei%7CU+Square+by+A+Train%2C+Taipei&destination=MRT+Huzhou+Station%2C+Taipei&travelmode=walking",
      toBarTransitUrl:
        "https://www.google.com/maps/dir/?api=1&origin=Uni-President+Department+Store+Taipei&destination=U+Square+by+A+Train%2C+Taipei&travelmode=transit",
      toHuzhouTransitUrl:
        "https://www.google.com/maps/dir/?api=1&origin=U+Square+by+A+Train%2C+Taipei&destination=MRT+Huzhou+Station%2C+Taipei&travelmode=transit",
    },
  };

  let currentPlanId = "dtown";
  let currentView = "all";
  let map = null;
  let routeLayerGroup = null;

  function buildSearchUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function createPinIcon(num, variant) {
    return L.divIcon({
      className: "",
      html: `<div class="custom-pin custom-pin--${variant}">${num}</div>`,
      iconSize: variant === "bar" ? [32, 32] : [28, 28],
      iconAnchor: variant === "bar" ? [16, 16] : [14, 14],
      popupAnchor: [0, -14],
    });
  }

  function popupHtml(stop) {
    return `
      <div class="popup-box">
        <div class="popup-box__time">${stop.time}</div>
        <div class="popup-box__title">${stop.num}. ${stop.name}</div>
        <div style="font-size:12px;color:#5a4f46;margin-bottom:6px;">${stop.note}</div>
        <a class="popup-box__link" href="${buildSearchUrl(stop.mapsQuery)}" target="_blank" rel="noopener">在 Google Maps 開啟 →</a>
      </div>
    `;
  }

  function initMap() {
    const el = document.getElementById("routeMap");
    if (!el || typeof L === "undefined") return;

    map = L.map(el, {
      zoomControl: true,
      scrollWheelZoom: false,
      tap: true,
    });

    const primaryTiles = L.tileLayer(
      "https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}",
      {
        attribution: "&copy; 內政部國土測繪中心 NLSC",
        maxZoom: 18,
      }
    ).addTo(map);

    let fallbackLoaded = false;
    let tileErrors = 0;
    primaryTiles.on("tileerror", () => {
      tileErrors += 1;
      if (!fallbackLoaded && tileErrors >= 3) {
        fallbackLoaded = true;
        map.removeLayer(primaryTiles);
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap contributors",
          maxZoom: 19,
        }).addTo(map);
      }
    });

    routeLayerGroup = L.layerGroup().addTo(map);
    renderMapRoute();
  }

  function renderMapRoute() {
    if (!map || !routeLayerGroup) return;
    routeLayerGroup.clearLayers();

    const plan = BAR_PLANS[currentPlanId];
    const barStop = {
      num: 6,
      time: plan.time,
      name: `${plan.fullName}（${plan.badge}）`,
      note: plan.note,
      lat: plan.lat,
      lng: plan.lng,
      mapsQuery: plan.mapsQuery,
      type: "bar",
    };

    const walkCoords = XINYI_STOPS.map((s) => [s.lat, s.lng]);
    const transitCoords = [
      [XINYI_STOPS[XINYI_STOPS.length - 1].lat, XINYI_STOPS[XINYI_STOPS.length - 1].lng],
      [barStop.lat, barStop.lng],
      [HUZHOU_STOP.lat, HUZHOU_STOP.lng],
    ];

    L.polyline(walkCoords, {
      color: "#7a232e",
      weight: 3.5,
      opacity: 0.9,
    }).addTo(routeLayerGroup);

    L.polyline(transitCoords, {
      color: "#9c7435",
      weight: 3,
      opacity: 0.88,
      dashArray: "7 7",
    }).addTo(routeLayerGroup);

    const allStops = [...XINYI_STOPS, barStop, HUZHOU_STOP];
    allStops.forEach((stop) => {
      L.marker([stop.lat, stop.lng], {
        icon: createPinIcon(stop.num, stop.type),
      })
        .bindPopup(popupHtml(stop))
        .addTo(routeLayerGroup);
    });

    fitMapView();
  }

  function fitMapView() {
    if (!map) return;
    const plan = BAR_PLANS[currentPlanId];
    if (currentView === "xinyi") {
      const bounds = L.latLngBounds(XINYI_STOPS.map((s) => [s.lat, s.lng]));
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 16 });
    } else {
      const coords = [
        ...XINYI_STOPS.map((s) => [s.lat, s.lng]),
        [plan.lat, plan.lng],
        [HUZHOU_STOP.lat, HUZHOU_STOP.lng],
      ];
      map.fitBounds(L.latLngBounds(coords), { padding: [34, 34], maxZoom: 15 });
    }
  }

  function updatePlanUI(planId) {
    if (!BAR_PLANS[planId]) return;
    currentPlanId = planId;
    const plan = BAR_PLANS[planId];

    // Switcher tabs
    document.querySelectorAll(".plan-tab").forEach((btn) => {
      const active = btn.dataset.plan === planId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    // Bar cards highlight
    document.querySelectorAll(".bar-card").forEach((card) => {
      const active = card.dataset.plan === planId;
      card.classList.toggle("is-selected", active);
      const selectBtn = card.querySelector("[data-select-plan]");
      if (selectBtn) {
        selectBtn.textContent = active ? "目前套用中" : "切換為今晚路線";
      }
    });

    // Dynamic text & links
    const heroBarName = document.getElementById("heroBarName");
    if (heroBarName) heroBarName.textContent = plan.shortName;

    const fullMapLinks = document.querySelectorAll("[data-full-map-link]");
    fullMapLinks.forEach((a) => {
      a.href = plan.fullMapUrl;
    });

    const mapFullLabel = document.getElementById("mapFullBtnLabel");
    if (mapFullLabel) {
      mapFullLabel.textContent = `開啟整天聯合 Google 地圖（${plan.shortName} 版）`;
    }

    const toBarLink = document.getElementById("toBarTransitLink");
    if (toBarLink) toBarLink.href = plan.toBarTransitUrl;

    const toHuzhouLinks = document.querySelectorAll("[data-return-transit-link]");
    toHuzhouLinks.forEach((a) => {
      a.href = plan.toHuzhouTransitUrl;
    });

    // Return card metrics
    const elDepart = document.getElementById("returnDepart");
    const elMrt = document.getElementById("returnMrt");
    const elArrive = document.getElementById("returnArrive");
    const elTitle = document.getElementById("returnTitle");
    const elDetail = document.getElementById("returnDetail");

    if (elDepart) elDepart.textContent = plan.departTime;
    if (elMrt) elMrt.textContent = plan.mrtDuration;
    if (elArrive) elArrive.textContent = plan.arriveTime;
    if (elTitle) elTitle.textContent = plan.returnTitle;
    if (elDetail) elDetail.textContent = plan.returnDetail;

    renderMapRoute();
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-shown");
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => {
      toast.classList.remove("is-shown");
    }, 2400);
  }

  function setupShareButton() {
    const shareBtn = document.getElementById("sharePageBtn");
    if (!shareBtn) return;

    shareBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      const plan = BAR_PLANS[currentPlanId];
      const shareText = `🎄 12/18（五）信義耶誕漫步 × ${plan.fullName} 約會行程指南`;

      if (navigator.share) {
        try {
          await navigator.share({
            title: "12/18（五）信義耶誕 × 微醺約會行程",
            text: shareText,
            url: shareUrl,
          });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("已複製連結，直接貼到 LINE 分享吧！");
      } catch (_) {
        const input = document.createElement("input");
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        showToast("已複製連結，直接貼到 LINE 分享吧！");
      }
    });
  }

  function setupScrollReveal() {
    const cards = document.querySelectorAll(".stop-card");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    cards.forEach((card) => observer.observe(card));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero");
    if (hero) {
      requestAnimationFrame(() => hero.classList.add("is-ready"));
    }

    document.querySelectorAll(".plan-tab").forEach((btn) => {
      btn.addEventListener("click", () => updatePlanUI(btn.dataset.plan));
    });

    document.querySelectorAll("[data-select-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const planId = btn.dataset.selectPlan;
        updatePlanUI(planId);
        showToast(`已切換為「${BAR_PLANS[planId].fullName}」路線與地圖`);
      });
    });

    document.querySelectorAll(".map-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        currentView = chip.dataset.view;
        document.querySelectorAll(".map-chip").forEach((c) => {
          c.classList.toggle("is-active", c.dataset.view === currentView);
        });
        fitMapView();
      });
    });

    initMap();
    updatePlanUI("dtown");
    setupShareButton();
    setupScrollReveal();
  });
})();
