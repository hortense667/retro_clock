#include <M5Unified.h>
#include <Preferences.h>
#include <WiFi.h>
#include <time.h>
#include <esp_sleep.h>
#include <esp_sntp.h>
#include <math.h>
#include <algorithm>
#include "pil_draw.h"
#include "games_1_50.h"
#include "games_51_100.h"

// ============================================================
// Wi-Fi / NTP 設定（ご自宅のWi-Fiに合わせて書き換えてください）
// ※ SSIDが空("")または"YOUR_WIFI_SSID"のままなら内蔵RTCで起動します
// ============================================================
static const char* WIFI_SSID = "YOUR_WIFI_SSID";
static const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";
static constexpr uint32_t WIFI_TIMEOUT_MS = 10000;

// ============================================================
// レイアウト設定（M5Stack Tab5: 1280 x 720 横向き）
// ============================================================
static constexpr float ZOOM_PANEL = 1.40f;   // パネル表示時: 480 * 1.40 = 672px
static constexpr int   CX_PANEL   = 360;
static constexpr int   CY_PANEL   = 360;

static constexpr float ZOOM_FULL  = 1.50f;   // 全画面中央時: 480 * 1.50 = 720px (縦いっぱい)
static constexpr int   CX_FULL    = 640;
static constexpr int   CY_FULL    = 360;

static constexpr int   PANEL_X    = 730;     // 右側操作パネル開始X (幅 550px: 730..1280)
static constexpr int   PANEL_W    = 1280 - PANEL_X;

static constexpr int   BANNER_X   = PANEL_X + 2;
static constexpr int   BANNER_W   = PANEL_W - 4;
static constexpr int   BANNER_H   = 112;
static constexpr int   ALM_SUB_H  = 46;
static constexpr int   HEADER_BOT = BANNER_H + ALM_SUB_H; // 158

static constexpr uint8_t NORMAL_BRIGHTNESS = 160;

Preferences prefs;                           // NVS不揮発保存用

M5Canvas spr(&M5.Display);                   // 480x480 オフスクリーン描画用
M5Canvas clockBannerSpr(&M5.Display);        // サイドパネル最上段の特大デジタル時計用スプライト
M5Canvas thumbCache[NUM_GAMES] = {           // 100本分の160x160サムネイルキャッシュ
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display),
  M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display), M5Canvas(&M5.Display)
};
bool thumbReady[NUM_GAMES] = {false};
int browseThumbCursor = 0;

// 状態管理
int currentIdx = 0;
int menuPage = 0;
bool autoMode = true;
bool fullScreenMode = true;
bool leftBrowserOpen = false;
bool alarmScreenOpen = false;
bool alarmDetailOpen = false;
bool scrollVertical = true;
int browseScrollPx = 0;
bool upsideDown = false;

// サイドパネル内サブ画面: 0=通常, 1=手動時刻設定
int panelView = 0;
static constexpr uint32_t idleSeconds[] = {0, 30, 60, 180, 300, 600, 900, 1800, 3600};
static constexpr int idleCount = sizeof(idleSeconds) / sizeof(idleSeconds[0]);
static int idleIndex = 4;
static uint32_t lastActivityMs = 0;
static bool screenOff = false;
static bool ignoreWakeTouch = false;
static bool ringNotice = false;
int editHour = 12;
int editMinute = 0;
int editSecond = 0;
int editField = 0;

// ============================================================
// アラーム＆スヌーズ設定状態（電源断後もNVSで保持）
// ============================================================
static constexpr int NUM_TONES = 8;
bool alarmEnabled = false;
int alarmHour = 7;
int alarmMinute = 0;
int alarmField = 0;                          // 0: 時(HH), 1: 分(MM)
int alarmTone = 0;                           // 0..7
int alarmVolume = 160;                       // 0..255

// テンキー4桁入力バッファ（0..4桁: [H1, H2, M1, M2]）
int keypadDigits[4] = {0, 0, 0, 0};
int keypadCount = 0;

// 長押し連続送り（▲/▼ボタン）状態
bool holdStepActive = false;
int holdStepField = 0;
int holdStepDelta = 0;
uint32_t holdStartMs = 0;
uint32_t lastHoldRepeatMs = 0;

// スヌーズ設定（NVS保存）
int snoozeIntervalMin = 5;
int snoozeMaxRings = 3;
bool snoozeRotateTone = true;

// スヌーズ＆プレビュー実行中ランタイム状態
int lastAlarmTriggerMinKey = -1;
bool alarmRinging = false;
int ringCountSoFar = 0;
bool snoozeWaiting = false;
uint32_t snoozeNextRingMs = 0;
int snoozeDispHour = 0;
int snoozeDispMin = 0;
uint32_t lastBeepMs = 0;
int beepStep = 0;

bool previewPlaying = false;
int previewToneIdx = 0;
int previewStep = 0;
int previewTotalSteps = 0;
uint32_t lastPreviewBeepMs = 0;

uint32_t gameStartMs = 0;
int lastMinute = -1;
bool needFullRedraw = true;
bool needPanelRedraw = true;
bool needBrowserRedraw = true;
bool needAlarmRedraw = true;
bool ntpSynced = false;
static const char* clockStatus = "[NO WIFI CONFIG]";
bool manualTimeSet = false;

// タッチドラッグ（スクロール用）状態
bool isDragging = false;
bool didScroll = false;
int dragStartX = 0;
int dragStartY = 0;
int dragLastX = 0;
int dragLastY = 0;
int dragMovedDist = 0;
uint32_t touchDownMs = 0;
uint32_t blockBrowserClickUntilMs = 0;

// ============================================================
// 不揮発メモリ(NVS)へ設定を保存／復元
// ============================================================
// Persist snoozes also during the short awake window just before a ring.
static int64_t rtcStamp();
static void persistSnooze() {
  int64_t due=0;
  if (snoozeWaiting) {
    int64_t now=rtcStamp();
    if (now<0) return;
    due=now+snoozeIntervalMin*60;
  }
  prefs.begin("rclock100",false);
  prefs.putLong64("snzDue",due);
  prefs.putInt("snzDone",snoozeWaiting?ringCountSoFar:0);
  prefs.end();
}
static void saveSettingsToNVS() {
  prefs.begin("rclock100", false);
  if (!snoozeWaiting && prefs.getLong64("snzDue",0)) prefs.putLong64("snzDue",0);
  prefs.putBool("alm_en", alarmEnabled);
  prefs.putInt("alm_h", alarmHour);
  prefs.putInt("alm_m", alarmMinute);
  prefs.putInt("alm_tone", alarmTone);
  prefs.putInt("alm_vol", alarmVolume);
  prefs.putInt("snz_int", snoozeIntervalMin);
  prefs.putInt("snz_max", snoozeMaxRings);
  prefs.putBool("snz_rot", snoozeRotateTone);
  prefs.putInt("idle_sec", idleSeconds[idleIndex]);
  prefs.putBool("scr_v", scrollVertical);
  prefs.putBool("flip_ud", upsideDown);
  prefs.putBool("auto_m", autoMode);
  prefs.putInt("game_idx", currentIdx);
  prefs.end();
}

static void loadSettingsFromNVS() {
  prefs.begin("rclock100", true);
  alarmEnabled      = prefs.getBool("alm_en", false);
  alarmHour         = imod_pos(prefs.getInt("alm_h", 7), 24);
  alarmMinute       = imod_pos(prefs.getInt("alm_m", 0), 60);
  alarmTone         = imod_pos(prefs.getInt("alm_tone", 0), NUM_TONES);
  alarmVolume       = std::max<int>(0, std::min<int>(255, (int)prefs.getInt("alm_vol", 160)));
  snoozeIntervalMin = std::max<int>(1, std::min<int>(30, (int)prefs.getInt("snz_int", 5)));
  snoozeMaxRings    = std::max<int>(1, std::min<int>(99, (int)prefs.getInt("snz_max", 3)));
  snoozeRotateTone  = prefs.getBool("snz_rot", true);
  const int savedIdleSec = prefs.getInt("idle_sec", 300);
  for (int i = 0; i < idleCount; ++i)
    if (savedIdleSec == (int)idleSeconds[i]) idleIndex = i;
  scrollVertical    = prefs.getBool("scr_v", true);
  upsideDown        = prefs.getBool("flip_ud", false);
  autoMode          = prefs.getBool("auto_m", true);
  currentIdx        = imod_pos(prefs.getInt("game_idx", 0), NUM_GAMES);
  prefs.end();
}

static void markAlarmEditedAndAutoOn() {
  alarmEnabled = true;
  lastAlarmTriggerMinKey = -1;
  snoozeWaiting = false;
  ringCountSoFar = 0;
  saveSettingsToNVS();
}

// ============================================================
// 3列 × 2行 スクロールブラウザのジオメトリ定数
// ============================================================
static constexpr int COLS = 3;
static constexpr int ROWS = 2;
static constexpr int CARD_W = 380;
static constexpr int CARD_H = 290;
static constexpr int GAP_X  = 24;
static constexpr int GAP_Y  = 22;
static constexpr int GRID_TOP = 68;
static constexpr int GRID_LEFT = 46;
static constexpr int THUMB_SZ = 160;
static constexpr float THUMB_SCALE = (float)THUMB_SZ / (float)SIZE;

static constexpr int NUM_COL_PAGES = (NUM_GAMES + ROWS - 1) / ROWS;
static constexpr int TOTAL_H_SPAN = NUM_COL_PAGES * (CARD_W + GAP_X);
static constexpr int VIEW_W = 1280 - GRID_LEFT * 2;
static constexpr int MAX_H_SCROLL = std::max(0, TOTAL_H_SPAN - GAP_X - VIEW_W);

static constexpr int NUM_ROW_PAGES = (NUM_GAMES + COLS - 1) / COLS;
static constexpr int TOTAL_V_SPAN = NUM_ROW_PAGES * (CARD_H + GAP_Y);
static constexpr int VIEW_H = 720 - GRID_TOP - 18;
static constexpr int MAX_V_SCROLL = std::max(0, TOTAL_V_SPAN - GAP_Y - VIEW_H);

// ============================================================
// 画面回転適用（上下入れ替えオプション）
// ============================================================
static void applyScreenRotation() {
  M5.Display.setRotation(upsideDown ? 3 : 1);
  needFullRedraw = true;
  needPanelRedraw = true;
  needBrowserRedraw = true;
  needAlarmRedraw = true;
}

// ============================================================
// アラーム音再生（既存4種 ＋ ゲームプレイ音風4種 ＝ 全8種）
// ============================================================
static const char* TONE_NAMES[NUM_TONES] = {
  "RETRO CHIME",   // 0: 既存1 ファミコン風アルペジオ
  "ARCADE BEEP",   // 1: 既存2 2音交互ビープ
  "WAKE PULSE",    // 2: 既存3 ダブルパルス
  "SOFT BELL",     // 3: 既存4 穏やかなベル
  "COIN & 1UP",    // 4: ゲーム音1 コイン音〜1UPジングル
  "STAGE START",   // 5: ゲーム音2 ステージ開始ファンファーレ
  "DOT CHOMP",     // 6: ゲーム音3 迷路ドット食べ＆パワーアップ
  "UFO LASER"      // 7: ゲーム音4 レーザー発射＆UFO電子音
};

static int activeRingTone() {
  if (!snoozeRotateTone || ringCountSoFar <= 1) {
    return alarmTone;
  }
  return (alarmTone + (ringCountSoFar - 1)) % NUM_TONES;
}

static uint32_t getToneStepIntervalMs(int toneIdx) {
  switch (toneIdx) {
    case 3: return 340;
    case 4: return 155;
    case 5: return 145;
    case 6: return 130;
    case 7: return 135;
    default: return 210;
  }
}

static int getToneCycleSteps(int toneIdx) {
  switch (toneIdx) {
    case 0: return 4;
    case 1: return 4;
    case 2: return 4;
    case 3: return 3;
    case 4: return 8;
    case 5: return 6;
    case 6: return 8;
    case 7: return 8;
    default: return 4;
  }
}

static void playAlarmSample(int toneIdx, int step, bool preview) {
  if (alarmVolume <= 0 || !M5.Speaker.isEnabled()) return;
  M5.Speaker.setVolume((uint8_t)alarmVolume);

  switch (toneIdx) {
    case 0: {
      int notes[4] = {784, 988, 1175, 1568};
      M5.Speaker.tone(notes[step % 4], preview ? 110 : 120);
      break;
    }
    case 1: {
      int freq = (step % 2 == 0) ? 1046 : 880;
      M5.Speaker.tone(freq, preview ? 100 : 110);
      break;
    }
    case 2: {
      int freq = (step % 4 < 2) ? 1318 : 659;
      M5.Speaker.tone(freq, preview ? 90 : 95);
      break;
    }
    case 3: {
      int notes[3] = {587, 880, 784};
      M5.Speaker.tone(notes[step % 3], preview ? 160 : 180);
      break;
    }
    case 4: {
      int notes[8] = {988, 1319, 0, 1319, 1568, 2637, 2093, 2349};
      int f = notes[step % 8];
      if (f > 0) M5.Speaker.tone(f, (step % 8 == 1 || step % 8 == 7) ? 140 : 90);
      break;
    }
    case 5: {
      int notes[6] = {523, 659, 784, 1047, 784, 1047};
      M5.Speaker.tone(notes[step % 6], (step % 6 == 5) ? 220 : 95);
      break;
    }
    case 6: {
      int notes[8] = {440, 587, 440, 587, 659, 784, 988, 1175};
      M5.Speaker.tone(notes[step % 8], 85);
      break;
    }
    case 7: {
      int notes[8] = {1760, 1397, 1047, 784, 1480, 1661, 1480, 1661};
      M5.Speaker.tone(notes[step % 8], 90);
      break;
    }
  }
}

static void startToneCyclePreview(int toneIdx) {
  if (alarmVolume <= 0 || !M5.Speaker.isEnabled()) {
    previewPlaying = false;
    return;
  }
  previewPlaying = true;
  previewToneIdx = toneIdx;
  previewStep = 0;
  previewTotalSteps = getToneCycleSteps(toneIdx);
  lastPreviewBeepMs = millis();
  playAlarmSample(previewToneIdx, previewStep++, true);
}

static void updateAlarmSound(uint32_t nowMs) {
  if (alarmRinging) {
    previewPlaying = false;
    int tIdx = activeRingTone();
    uint32_t interval = getToneStepIntervalMs(tIdx);
    if (nowMs - lastBeepMs >= interval) {
      lastBeepMs = nowMs;
      playAlarmSample(tIdx, beepStep++, false);
    }
    return;
  }

  if (previewPlaying) {
    uint32_t interval = getToneStepIntervalMs(previewToneIdx);
    if (nowMs - lastPreviewBeepMs >= interval) {
      lastPreviewBeepMs = nowMs;
      if (previewStep < previewTotalSteps) {
        playAlarmSample(previewToneIdx, previewStep++, true);
      } else {
        previewPlaying = false;
      }
    }
  }
}

// ============================================================
// 160x160 サムネイル生成（480x480で等倍描画 → 1/3縮小転送＋円形マスク）
// ============================================================
static void ensureThumbnail(int idx) {
  if (idx < 0 || idx >= NUM_GAMES || thumbReady[idx]) return;
  auto &tspr = thumbCache[idx];
  if (tspr.width() != THUMB_SZ) {
    tspr.setPsram(true);
    tspr.setColorDepth(16);
    tspr.createSprite(THUMB_SZ, THUMB_SZ);
  }

  spr.fillScreen(TFT_BLACK);
  PilDraw fullPd(spr);
  GAMES[idx].draw(fullPd, 2.6f);

  int r2 = RADIUS * RADIUS;
  for (int y = 0; y < SIZE; y++) {
    int dy = y - CENTER;
    int dy2 = dy * dy;
    if (dy2 >= r2) {
      spr.drawFastHLine(0, y, SIZE, TFT_BLACK);
    } else {
      int span = (int)sqrtf((float)(r2 - dy2));
      int lx = CENTER - span;
      int rx = CENTER + span;
      if (lx > 0) spr.drawFastHLine(0, y, lx, TFT_BLACK);
      if (rx < SIZE) spr.drawFastHLine(rx, y, SIZE - rx, TFT_BLACK);
    }
  }

  tspr.fillScreen(TFT_BLACK);
  spr.pushRotateZoom(&tspr, THUMB_SZ * 0.5f, THUMB_SZ * 0.5f, 0.0f, THUMB_SCALE, THUMB_SCALE);

  int tc = THUMB_SZ / 2;
  int tr = tc - 2;
  tspr.drawCircle(tc, tc, tr, (uint16_t)rgb(95, 110, 145));
  thumbReady[idx] = true;
}

// ============================================================
// 起動時のWi-Fi接続 ＆ NTP日本時間(JST)同期 → 内蔵RTCへ保存
// ============================================================
static void syncTimeViaNTP() {
  if (!WIFI_SSID || WIFI_SSID[0] == '\0' || strcmp(WIFI_SSID, "YOUR_WIFI_SSID") == 0) {
    return;
  }

  auto &lcd = M5.Display;
  lcd.setBrightness(NORMAL_BRIGHTNESS);
  lcd.fillScreen(TFT_BLACK);
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(lcd.color565(255, 225, 100));
  lcd.drawString("Retro Game Clock 100", 640, 290);
  lcd.setTextSize(2);
  lcd.setTextColor(lcd.color565(180, 200, 230));
  lcd.drawString("Connecting Wi-Fi for NTP sync...", 640, 355);

#ifdef BOARD_SDIO_ESP_HOSTED_CLK
  WiFi.setPins(
    BOARD_SDIO_ESP_HOSTED_CLK,
    BOARD_SDIO_ESP_HOSTED_CMD,
    BOARD_SDIO_ESP_HOSTED_D0,
    BOARD_SDIO_ESP_HOSTED_D1,
    BOARD_SDIO_ESP_HOSTED_D2,
    BOARD_SDIO_ESP_HOSTED_D3,
    BOARD_SDIO_ESP_HOSTED_RESET
  );
#endif

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASS);

  uint32_t t0 = millis();
  while (WiFi.status() != WL_CONNECTED && (millis() - t0) < WIFI_TIMEOUT_MS) {
    delay(200);
  }

  if (WiFi.status() == WL_CONNECTED) {
    lcd.fillRect(160, 335, 960, 50, TFT_BLACK);
    lcd.drawString("Syncing JST time (ntp.nict.jp)...", 640, 355);

    // 年の検査だけでは、起動時に残っていた時刻も合格してしまう。
    (void)sntp_get_sync_status(); // 前回分の完了状態を消費
    configTzTime("JST-9", "ntp.nict.jp", "time.google.com", "ntp.jst.mfeed.ad.jp");
    struct tm timeinfo = {};
    bool gotValidTime = false;
    uint32_t ntpStart = millis();
    while ((millis() - ntpStart) < 20000) {
      if (sntp_get_sync_status() == SNTP_SYNC_STATUS_COMPLETED) {
        time_t epoch = time(nullptr);
        gotValidTime = localtime_r(&epoch, &timeinfo) && timeinfo.tm_year >= 125;
        break;
      }
      delay(50);
    }

    if (gotValidTime) {
      // 旧版のオフライン表示・手動設定との互換性のためRTCにはJSTを保存。
      clockStatus = "[NTP OK / NO RTC]";
      if (M5.Rtc.isEnabled()) {
        M5.Rtc.setDateTime(&timeinfo);
        auto t = M5.Rtc.getDateTime().time;
        int actual = t.hours * 3600 + t.minutes * 60 + t.seconds;
        int expected = timeinfo.tm_hour * 3600 + timeinfo.tm_min * 60 + timeinfo.tm_sec;
        int diff = (actual - expected + 86400) % 86400;
        clockStatus = (t.hours >= 0 && t.hours < 24 && t.minutes >= 0 && t.minutes < 60 &&
                       t.seconds >= 0 && t.seconds < 60 && diff <= 1)
                      ? "[NTP OK / RTC OK]" : "[NTP OK / RTC CHECK]";
      }
      ntpSynced = true;
      lcd.drawString(clockStatus, 640, 405);
      char buf[64];
      snprintf(buf, sizeof(buf), "Synced: %04d/%02d/%02d %02d:%02d:%02d JST",
               timeinfo.tm_year + 1900, timeinfo.tm_mon + 1, timeinfo.tm_mday,
               timeinfo.tm_hour, timeinfo.tm_min, timeinfo.tm_sec);
      lcd.fillRect(160, 335, 960, 50, TFT_BLACK);
      lcd.setTextColor(lcd.color565(90, 240, 130));
      lcd.drawString(buf, 640, 355);
      delay(2200);
    } else {
      clockStatus = "[NTP FAILED]";
      lcd.fillRect(160, 335, 960, 50, TFT_BLACK);
      lcd.setTextColor(lcd.color565(255, 140, 90));
      lcd.drawString("NTP failed - check time", 640, 355);
      delay(800);
    }
  } else {
    lcd.fillRect(160, 335, 960, 50, TFT_BLACK);
    lcd.setTextColor(lcd.color565(255, 140, 90));
    clockStatus = "[WIFI FAILED]";
    lcd.drawString("Wi-Fi failed - check time", 640, 355);
    delay(800);
  }

  WiFi.disconnect(true);
  WiFi.mode(WIFI_OFF);
  lcd.fillScreen(TFT_BLACK);
}

// ============================================================
// 現在時刻の取得＆手動時刻設定
// ============================================================
static uint32_t fallbackEpochSec = 12 * 3600;
static uint32_t fallbackBaseMs = 0;

static void readCurrentTime(int &hour, int &minute, int &second) {
  if (ntpSynced && !manualTimeSet) {
    time_t epoch = time(nullptr);
    struct tm jst = {};
    if (localtime_r(&epoch, &jst)) {
      hour = jst.tm_hour;
      minute = jst.tm_min;
      second = jst.tm_sec;
      return;
    }
  }
  if (M5.Rtc.isEnabled()) {
    auto dt = M5.Rtc.getDateTime();
    hour = dt.time.hours;
    minute = dt.time.minutes;
    second = dt.time.seconds;
  } else {
    uint32_t s = fallbackEpochSec + (millis() - fallbackBaseMs) / 1000;
    hour = (s / 3600) % 24;
    minute = (s / 60) % 60;
    second = s % 60;
  }
}

static void applyManualTime(int h, int m, int s) {
  h = imod_pos(h, 24);
  m = imod_pos(m, 60);
  s = imod_pos(s, 60);

  if (M5.Rtc.isEnabled()) {
    auto dt = M5.Rtc.getDateTime();
    dt.time.hours = h;
    dt.time.minutes = m;
    dt.time.seconds = s;
    M5.Rtc.setTime(&dt.time);
  }
  fallbackEpochSec = (uint32_t)(h * 3600 + m * 60 + s);
  fallbackBaseMs = millis();
  manualTimeSet = true;
  lastMinute = m;
}

// ============================================================
// アラームまでの残り時間（分単位）を計算
// ============================================================
static int calcMinutesUntilAlarm(int curHour, int curMinute, int curSecond) {
  int nowTotalSec = curHour * 3600 + curMinute * 60 + curSecond;
  int almTotalSec = alarmHour * 3600 + alarmMinute * 60;
  int diffSec = almTotalSec - nowTotalSec;
  if (diffSec <= 0) {
    diffSec += 24 * 3600;
  }
  return (diffSec + 59) / 60;
}

// ============================================================
// 時計オーバーレイ＆円形マスク（480x480スプライト上）
// ============================================================
static void drawClockAndMask(PilDraw &pd, int hour, int minute, int second, float localT) {
  if (localT < 8.0f && !(localT > 6.5f && ((int)(localT * 10) % 2 == 0))) {
    spr.setTextDatum(MC_DATUM);
    spr.setTextSize(2);
    int tw = (int)strlen(GAMES[currentIdx].name) * 12 + 20;
    spr.fillRect(CENTER - tw / 2, 34, tw, 28, TFT_BLACK);
    spr.drawRect(CENTER - tw / 2, 34, tw, 28, (uint16_t)rgb(255, 220, 80));
    spr.setTextColor((uint16_t)rgb(255, 245, 160));
    spr.drawString(GAMES[currentIdx].name, CENTER, 48);
  }

  int r2 = RADIUS * RADIUS;
  for (int y = 0; y < SIZE; y++) {
    int dy = y - CENTER;
    int dy2 = dy * dy;
    if (dy2 >= r2) {
      spr.drawFastHLine(0, y, SIZE, TFT_BLACK);
    } else {
      int span = (int)sqrtf((float)(r2 - dy2));
      int lx = CENTER - span;
      int rx = CENTER + span;
      if (lx > 0) spr.drawFastHLine(0, y, lx, TFT_BLACK);
      if (rx < SIZE) spr.drawFastHLine(rx, y, SIZE - rx, TFT_BLACK);
    }
  }

  for (int h = 0; h < 12; h++) {
    float a = (h * 30.0f - 90.0f) * M_PI / 180.0f;
    float x1 = CENTER + cosf(a) * (RADIUS - 20), y1 = CENTER + sinf(a) * (RADIUS - 20);
    float x2 = CENTER + cosf(a) * (RADIUS - 6),  y2 = CENTER + sinf(a) * (RADIUS - 6);
    pd.thickLine(x1, y1, x2, y2, rgb(0, 0, 0), 5);
    pd.thickLine(x1, y1, x2, y2, rgb(245, 245, 245), 3);
  }

  float hAng = (((hour % 12) + minute / 60.0f) * 30.0f - 90.0f) * M_PI / 180.0f;
  float mAng = ((minute + second / 60.0f) * 6.0f - 90.0f) * M_PI / 180.0f;
  float sAng = (second * 6.0f - 90.0f) * M_PI / 180.0f;

  pd.thickLine(CENTER - cosf(hAng) * 16, CENTER - sinf(hAng) * 16,
               CENTER + cosf(hAng) * 120, CENTER + sinf(hAng) * 120, rgb(0, 0, 0), 11);
  pd.thickLine(CENTER - cosf(hAng) * 16, CENTER - sinf(hAng) * 16,
               CENTER + cosf(hAng) * 120, CENTER + sinf(hAng) * 120, rgb(255, 255, 255), 7);

  pd.thickLine(CENTER - cosf(mAng) * 20, CENTER - sinf(mAng) * 20,
               CENTER + cosf(mAng) * 175, CENTER + sinf(mAng) * 175, rgb(0, 0, 0), 9);
  pd.thickLine(CENTER - cosf(mAng) * 20, CENTER - sinf(mAng) * 20,
               CENTER + cosf(mAng) * 175, CENTER + sinf(mAng) * 175, rgb(255, 255, 255), 5);

  pd.thickLine(CENTER - cosf(sAng) * 26, CENTER - sinf(sAng) * 26,
               CENTER + cosf(sAng) * 190, CENTER + sinf(sAng) * 190, rgb(0, 0, 0), 5);
  pd.thickLine(CENTER - cosf(sAng) * 26, CENTER - sinf(sAng) * 26,
               CENTER + cosf(sAng) * 190, CENTER + sinf(sAng) * 190, rgb(255, 105, 45), 3);
  spr.fillCircle(CENTER, CENTER, 7, (uint16_t)rgb(255, 105, 45));
}

// ============================================================
// 全画面モード時の左右タップ案内（アラーム鳴動中・スヌーズ待機中のバナー）
// ============================================================
static void drawFullEdgeHints() {
  auto &lcd = M5.Display;
  lcd.setTextSize(2);
  lcd.setTextColor(lcd.color565(90, 105, 135), TFT_BLACK);
  lcd.setTextDatum(ML_DATUM);
  lcd.drawString("<", 10, 360);
  lcd.setTextDatum(MR_DATUM);
  lcd.drawString(">", 1270, 360);

  if (alarmRinging) {
    bool canSnooze = (ringCountSoFar < snoozeMaxRings);
    lcd.fillRoundRect(390, 22, 500, 64, 12, lcd.color565(195, 28, 28));
    lcd.drawRoundRect(390, 22, 500, 64, 12, TFT_WHITE);
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(3);
    lcd.setTextColor(TFT_WHITE);
    char banner[48];
    if (canSnooze) {
      snprintf(banner, sizeof(banner), "TAP TO SNOOZE (%d/%d)", ringCountSoFar, snoozeMaxRings);
    } else {
      snprintf(banner, sizeof(banner), "FINAL ALARM! TAP STOP");
    }
    lcd.drawString(banner, 640, 54);
  } else if (snoozeWaiting) {
    lcd.fillRoundRect(410, 24, 460, 48, 10, lcd.color565(45, 24, 24));
    lcd.drawRoundRect(410, 24, 460, 48, 10, lcd.color565(255, 90, 90));
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(2);
    lcd.setTextColor(lcd.color565(255, 120, 120));
    char snzBuf[48];
    snprintf(snzBuf, sizeof(snzBuf), "SNOOZE -> %02d:%02d (%d/%d)",
             snoozeDispHour, snoozeDispMin, ringCountSoFar + 1, snoozeMaxRings);
    lcd.drawString(snzBuf, 640, 48);
  }
}

// ============================================================
// 左タップ：3列 × 2行 スクロール式ゲーム選択ブラウザ
// ============================================================
static void getCardRect(int idx, int &x, int &y) {
  if (scrollVertical) {
    int col = idx % COLS;
    int row = idx / COLS;
    x = GRID_LEFT + col * (CARD_W + GAP_X);
    y = GRID_TOP + row * (CARD_H + GAP_Y) - browseScrollPx;
  } else {
    int col = idx / ROWS;
    int row = idx % ROWS;
    x = GRID_LEFT + col * (CARD_W + GAP_X) - browseScrollPx;
    y = GRID_TOP + row * (CARD_H + GAP_Y);
  }
}

static void drawLeftBrowser() {
  auto &lcd = M5.Display;
  uint16_t bgCol = lcd.color565(10, 12, 20);
  lcd.fillScreen(bgCol);

  lcd.setTextDatum(ML_DATUM);
  lcd.setTextSize(2);
  lcd.setTextColor(lcd.color565(255, 225, 100), bgCol);
  char hdr[80];
  snprintf(hdr, sizeof(hdr), "SELECT CLOCK (3x2 %s)", scrollVertical ? "VERT" : "HORIZ");
  lcd.drawString(hdr, GRID_LEFT, 34);

  lcd.fillRoundRect(860, 14, 150, 40, 8, lcd.color565(32, 38, 58));
  lcd.drawRoundRect(860, 14, 150, 40, 8, lcd.color565(100, 115, 155));
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextColor(TFT_WHITE);
  lcd.drawString(scrollVertical ? "SCROLL: V" : "SCROLL: H", 935, 34);

  lcd.fillRoundRect(1025, 14, 209, 40, 8, lcd.color565(55, 62, 88));
  lcd.drawRoundRect(1025, 14, 209, 40, 8, lcd.color565(140, 155, 195));
  lcd.drawString("BACK TO CLOCK", 1129, 34);

  for (int i = 0; i < NUM_GAMES; i++) {
    int cx, cy;
    getCardRect(i, cx, cy);
    if (cx + CARD_W < 0 || cx > 1280 || cy + CARD_H < GRID_TOP || cy > 720) continue;

    bool sel = (i == currentIdx);
    uint16_t cardBg = sel ? lcd.color565(48, 34, 22) : lcd.color565(20, 24, 38);
    uint16_t cardBd = sel ? lcd.color565(255, 105, 45) : lcd.color565(65, 75, 105);

    lcd.fillRoundRect(cx, cy, CARD_W, CARD_H, 12, cardBg);
    lcd.drawRoundRect(cx, cy, CARD_W, CARD_H, 12, cardBd);

    ensureThumbnail(i);
    int tx = cx + 16;
    int ty = cy + (CARD_H - THUMB_SZ) / 2;
    thumbCache[i].pushSprite(&lcd, tx, ty);

    int infoX = cx + 188;
    lcd.setTextDatum(TL_DATUM);
    lcd.setTextSize(2);
    lcd.setTextColor(lcd.color565(150, 165, 195), cardBg);
    char numBuf[16];
    snprintf(numBuf, sizeof(numBuf), "#%03d", i + 1);
    lcd.drawString(numBuf, infoX, cy + 56);

    lcd.setTextSize(2);
    lcd.setTextColor(sel ? lcd.color565(255, 240, 150) : TFT_WHITE, cardBg);
    lcd.drawString(GAMES[i].name, infoX, cy + 92);

    if (sel) {
      lcd.setTextSize(1);
      lcd.setTextColor(lcd.color565(255, 130, 70), cardBg);
      lcd.drawString("ACTIVE", infoX, cy + 132);
    }
  }

  if (scrollVertical && MAX_V_SCROLL > 0) {
    int barH = std::max(40, (int)((float)VIEW_H * VIEW_H / TOTAL_V_SPAN));
    int barY = GRID_TOP + (int)((float)browseScrollPx / MAX_V_SCROLL * (VIEW_H - barH));
    lcd.fillRoundRect(1264, GRID_TOP, 8, VIEW_H, 4, lcd.color565(30, 35, 50));
    lcd.fillRoundRect(1264, barY, 8, barH, 4, lcd.color565(255, 180, 60));
  } else if (!scrollVertical && MAX_H_SCROLL > 0) {
    int barW = std::max(60, (int)((float)VIEW_W * VIEW_W / TOTAL_H_SPAN));
    int barX = GRID_LEFT + (int)((float)browseScrollPx / MAX_H_SCROLL * (VIEW_W - barW));
    lcd.fillRoundRect(GRID_LEFT, 704, VIEW_W, 8, 4, lcd.color565(30, 35, 50));
    lcd.fillRoundRect(barX, 704, barW, 8, 4, lcd.color565(255, 180, 60));
  }
}

// ============================================================
static void drawAlarmScreenClock(int hour, int minute, int second) {
  auto &lcd = M5.Display;
  const int cx = alarmDetailOpen ? 680 : 620;
  uint16_t boxBg = lcd.color565(20, 25, 42);
  lcd.fillRoundRect(cx - 160, 12, 320, 52, 12, boxBg);
  lcd.drawRoundRect(cx - 160, 12, 320, 52, 12, lcd.color565(85, 105, 145));
  char nowBuf[32];
  snprintf(nowBuf, sizeof(nowBuf), "NOW %02d:%02d:%02d", hour, minute, second);
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(lcd.color565(170, 230, 255), boxBg);
  lcd.drawString(nowBuf, cx, 38);
}

// アラーム詳細設定画面（音色8種・スヌーズ・音量：alarmDetailOpen）
// ============================================================
static void drawAlarmDetailScreen(int curHour, int curMinute, int curSecond) {
  auto &lcd = M5.Display;
  uint16_t bgScreen = lcd.color565(10, 12, 20);
  uint16_t cardBg   = lcd.color565(18, 22, 36);
  lcd.fillScreen(bgScreen);

  lcd.setTextDatum(ML_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(lcd.color565(255, 195, 90), bgScreen);
  lcd.drawString("ALARM DETAIL", 36, 36);

  drawAlarmScreenClock(curHour, curMinute, curSecond);

  lcd.fillRoundRect(865, 12, 380, 52, 12, lcd.color565(45, 95, 185));
  lcd.drawRoundRect(865, 12, 380, 52, 12, lcd.color565(140, 195, 255));
  lcd.setTextSize(3);
  lcd.setTextColor(TFT_WHITE);
  lcd.drawString("BACK TO ALARM", 1055, 38);

  // 左カード：音色8種
  lcd.fillRoundRect(30, 78, 600, 618, 16, cardBg);
  lcd.drawRoundRect(30, 78, 600, 618, 16, lcd.color565(65, 78, 112));

  lcd.setTextDatum(TL_DATUM);
  lcd.setTextSize(2);
  lcd.setTextColor(lcd.color565(190, 210, 240), cardBg);
  lcd.drawString("TONE (TAP = 1 CYCLE PREVIEW)", 52, 98);

  for (int i = 0; i < NUM_TONES; i++) {
    int col = i % 2;
    int row = i / 2;
    int bx = 52 + col * 284;
    int by = 134 + row * 130;
    bool sel = (alarmTone == i);
    uint16_t baseCol = (i >= 4) ? lcd.color565(42, 34, 62) : lcd.color565(26, 32, 48);
    uint16_t selCol  = (i >= 4) ? lcd.color565(145, 70, 195) : lcd.color565(45, 95, 185);
    uint16_t tBg = sel ? selCol : baseCol;
    uint16_t tBd = sel ? lcd.color565(220, 235, 255) : lcd.color565(75, 88, 120);
    lcd.fillRoundRect(bx, by, 272, 112, 14, tBg);
    lcd.drawRoundRect(bx, by, 272, 112, 14, tBd);
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(3);
    lcd.setTextColor(TFT_WHITE);
    lcd.drawString(TONE_NAMES[i], bx + 136, by + 46);
    lcd.setTextSize(1);
    lcd.setTextColor(lcd.color565(210, 220, 240));
    lcd.drawString((i >= 4) ? "GAME SFX" : "CLASSIC", bx + 136, by + 84);
  }

  // 右カード：スヌーズ設定・音量設定
  lcd.fillRoundRect(650, 78, 600, 618, 16, cardBg);
  lcd.drawRoundRect(650, 78, 600, 618, 16, lcd.color565(65, 78, 112));

  lcd.setTextDatum(TL_DATUM);
  lcd.setTextSize(2);
  lcd.setTextColor(lcd.color565(255, 210, 120), cardBg);
  lcd.drawString("SNOOZE INTERVAL (MIN)", 674, 102);

  int intOpts[5] = {1, 3, 5, 10, 15};
  const char* intLbls[5] = {"1m", "3m", "5m", "10m", "15m"};
  for (int i = 0; i < 5; i++) {
    int bx = 674 + i * 112;
    int by = 136;
    bool sel = (snoozeIntervalMin == intOpts[i]);
    uint16_t bg = sel ? lcd.color565(217, 119, 6) : lcd.color565(26, 30, 48);
    uint16_t fg = sel ? TFT_BLACK : TFT_WHITE;
    lcd.fillRoundRect(bx, by, 104, 68, 12, bg);
    lcd.drawRoundRect(bx, by, 104, 68, 12, lcd.color565(95, 110, 145));
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(2);
    lcd.setTextColor(fg);
    lcd.drawString(intLbls[i], bx + 52, by + 34);
  }

  lcd.setTextDatum(TL_DATUM);
  lcd.setTextSize(2);
  lcd.setTextColor(lcd.color565(255, 210, 120), cardBg);
  lcd.drawString("MAX RINGS (TOTAL)", 674, 232);

  int maxOpts[5] = {1, 2, 3, 5, 99};
  const char* maxLbls[5] = {"1(OFF)", "2x", "3x", "5x", "INF"};
  for (int i = 0; i < 5; i++) {
    int bx = 674 + i * 112;
    int by = 266;
    bool sel = (snoozeMaxRings == maxOpts[i]);
    uint16_t bg = sel ? lcd.color565(217, 119, 6) : lcd.color565(26, 30, 48);
    uint16_t fg = sel ? TFT_BLACK : TFT_WHITE;
    lcd.fillRoundRect(bx, by, 104, 68, 12, bg);
    lcd.drawRoundRect(bx, by, 104, 68, 12, lcd.color565(95, 110, 145));
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(2);
    lcd.setTextColor(fg);
    lcd.drawString(maxLbls[i], bx + 52, by + 34);
  }

  uint16_t rotBg = snoozeRotateTone ? lcd.color565(135, 65, 185) : lcd.color565(26, 30, 48);
  lcd.fillRoundRect(674, 362, 552, 76, 14, rotBg);
  lcd.drawRoundRect(674, 362, 552, 76, 14, lcd.color565(120, 135, 175));
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(TFT_WHITE);
  lcd.drawString(snoozeRotateTone ? "SNOOZE TONE: ROTATE (ON)" : "SNOOZE TONE: FIXED (OFF)",
                 674 + 276, 400);

  lcd.setTextDatum(TL_DATUM);
  lcd.setTextSize(2);
  lcd.setTextColor(lcd.color565(190, 210, 240), cardBg);
  lcd.drawString("VOLUME", 674, 464);

  struct VolOpt { int val; const char* lbl; };
  VolOpt vopts[4] = {{0, "MUTE"}, {64, "LOW"}, {150, "MED"}, {255, "HIGH"}};
  for (int i = 0; i < 4; i++) {
    int col = i % 2;
    int row = i / 2;
    int bx = 674 + col * 282;
    int by = 498 + row * 96;
    bool sel = (std::abs(alarmVolume - vopts[i].val) < 25);
    uint16_t vBg = sel ? lcd.color565(45, 145, 85) : lcd.color565(26, 30, 48);
    uint16_t vBd = sel ? lcd.color565(130, 250, 170) : lcd.color565(75, 88, 120);
    lcd.fillRoundRect(bx, by, 270, 82, 14, vBg);
    lcd.drawRoundRect(bx, by, 270, 82, 14, vBd);
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(3);
    lcd.setTextColor(TFT_WHITE);
    lcd.drawString(vopts[i].lbl, bx + 135, by + 41);
  }
}

// ============================================================
// 全画面アラーム基本画面（左: 時刻/下に▲▼/ON-OFF + 残り時間, 右: テンキー + DETAIL）
// ============================================================
// Local civil seconds from 2000-01-01. The older firmware also keeps JST in the RTC.
static int64_t rtcStamp() {
  if (!M5.Rtc.isEnabled()) return -1;
  auto dt = M5.Rtc.getDateTime();
  int y=dt.date.year, m=dt.date.month, d=dt.date.date;
  int h=dt.time.hours, n=dt.time.minutes, s=dt.time.seconds;
  if (y<2025 || y>2099 || m<1 || m>12 || d<1 || h<0 || h>23 ||
      n<0 || n>59 || s<0 || s>59) return -1;
  const int days[]={31,28,31,30,31,30,31,31,30,31,30,31};
  if (d>days[m-1]+(m==2 && y%4==0)) return -1;
  int total=(y-2000)*365+(y-1997)/4+d-1;
  for (int k=1;k<m;k++) total+=days[k-1]+(k==2 && y%4==0);
  return (int64_t)total*86400+h*3600+n*60+s;
}

static int nextSeconds(int h,int m,int s) {
  if (!alarmEnabled) return -1;
  int delta=(alarmHour-h)*3600+(alarmMinute-m)*60-s;
  if (delta<=0) delta+=86400;
  if (snoozeWaiting) {
    int32_t left=(int32_t)(snoozeNextRingMs-millis());
    if (left<=0) return 0;
    delta=std::min<int>(delta,(left+999)/1000);
  }
  return delta;
}

// INA226, 5 milliohm shunt. Positive raw shunt voltage = discharge on Tab5.
static constexpr float packWh=7.4f*2.2f;
static constexpr float standbyBudgetW=1.30f; // planning assumption, not a measured deep sleep value
static float volts=0, watts=0;
static int percentLeft=-1;
static bool sleepFault=false;
static void sampleBattery() {
  uint8_t b[2]={},i[2]={};
  percentLeft=-1;
  if (!M5.In_I2C.readRegister(0x41,2,b,2,100000) ||
      !M5.In_I2C.readRegister(0x41,1,i,2,100000)) return;
  float v=((b[0]<<8)|b[1])*0.00125f;
  if (v<6.0f || v>8.55f) return;
  volts=v;
  watts=v*(int16_t)((i[0]<<8)|i[1])*0.0005f;
  const float curve[]={6.0f,6.8f,7.1f,7.3f,7.5f,7.7f,7.9f,8.1f,8.36f};
  const int pct[]={0,5,12,25,45,60,77,90,100};
  percentLeft=100;
  for (int k=1;k<9;k++) if (v<=curve[k]) {
    percentLeft=pct[k-1]+(int)((pct[k]-pct[k-1])*(v-curve[k-1])/(curve[k]-curve[k-1]));
    break;
  }
}

// Model the loss in estimated percentage points per hour, not instantaneous sleep current.
static const char* const rateKeys[]={"rate0","rate1","rate2","rate3","rate4","rate5","rate6"};
static int rateCount=0;
static float lossPerHour=0;
static int lastDrop=-1, lastMinutes=0;

static void loadHistory() {
  int values[7]={};
  rateCount=0;
  for (int k=0;k<7;k++) {
    int v=prefs.getInt(rateKeys[k],0);
    if (v>0 && v<=20000) values[rateCount++]=v;
  }
  std::sort(values,values+rateCount);
  // Upper median with a margin for voltage noise; do not extrapolate beyond 1%/h.
  lossPerHour=rateCount>=3?std::max<float>(1.0f,values[rateCount/2]*0.00125f):0;
  lastDrop=prefs.getInt("lossPct",-1);
  lastMinutes=prefs.getInt("lossMin",0);
}

// Make comparable measurements with the backlight off at both ends.
static bool darkReading() {
  delay(300);
  float vv[7],ww[7];
  int pp[7];
  for(int k=0;k<7;k++) {
    sampleBattery();
    if (percentLeft<0 || watts<0.05f || watts>4.0f) return false;
    vv[k]=volts; ww[k]=watts; pp[k]=percentLeft;
    delay(45);
  }
  std::sort(vv,vv+7); std::sort(ww,ww+7); std::sort(pp,pp+7);
  volts=vv[3]; watts=ww[3]; percentLeft=pp[3];
  return vv[5]-vv[1]<0.06f;
}

static void saveStart(int64_t now) {
  bool valid=darkReading();
  if (!prefs.begin("rclock100",false)) return;
  prefs.putLong64("learnAt",0);
  if (valid && prefs.putInt("preMv",(int)lroundf(volts*1000))==4 &&
      prefs.putInt("preMw",(int)lroundf(watts*1000))==4 &&
      prefs.putInt("prePct",percentLeft)==4) prefs.putLong64("learnAt",now);
  prefs.end();
}

static void learnAtBoot(bool slept,int64_t now,int64_t due) {
  if (!prefs.begin("rclock100",false)) return;
  loadHistory();
  int64_t start=prefs.getLong64("learnAt",0);
  int mv=prefs.getInt("preMv",0), mw=prefs.getInt("preMw",0), pct=prefs.getInt("prePct",-1);
  if(start) prefs.putLong64("learnAt",0);
  prefs.end();
  int64_t elapsed=now-start;
  if (!slept || start<=0 || elapsed<7200 || elapsed>86400 ||
      (due>0 && now>due+120) || pct<1 || pct>100 || mv<6000 || mv>8550 || mw<50) return;
  if (!darkReading()) return;
  int drop=pct-percentLeft;
  int finishMv=(int)lroundf(volts*1000);
  if (drop<1 || finishMv>mv-10 || fabsf(watts-mw/1000.0f)>0.65f) return;
  int rate=(int)lroundf(drop*3600000.0f/elapsed);
  if (rate<=0 || rate>20000 || !prefs.begin("rclock100",false)) return;
  int slot=prefs.getInt("rateNext",0);
  if(slot<0 || slot>=7) slot=0;
  if(prefs.putInt(rateKeys[slot],rate)==4) {
    prefs.putInt("rateNext",(slot+1)%7);
    prefs.putInt("lossPct",drop);
    prefs.putInt("lossMin",(int)(elapsed/60));
    prefs.putInt("endMv",finishMv);
    prefs.putLong64("endAt",now);
    loadHistory();
  }
  prefs.end();
}

static void durationLabel(char* dst,int minutes) {
  if(minutes<0) strcpy(dst,"--");
  else if(minutes>=6000) strcpy(dst,"99h+");
  else snprintf(dst,12,"%dh%02d",minutes/60,minutes%60);
}

// Signed INA226 measurement: negative = into the pack. A small dead band
// prevents near-zero sensor noise from being mistaken for charging.
static int packMilliAmps() {
  return percentLeft>=0 && volts>0 ? (int)lroundf(watts*1000.0f/volts) : 0;
}
static bool chargingNow() {
  return percentLeft>=0 && volts>0 && watts<=-0.010f*volts;
}
static void drawChargeIndicator() {
  auto &lcd=M5.Display;
  // The full-screen sprite occupies x=280..999. Keep clear of that area.
  lcd.fillRect(1008,16,268,70,TFT_BLACK);
  if (percentLeft>=0 && watts>=0.05f) return;
  bool charging=chargingNow();
  uint16_t ink=charging?lcd.color565(87,247,155):lcd.color565(146,161,180);
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextColor(ink,TFT_BLACK);
  lcd.setTextSize(3);
  lcd.drawString(percentLeft<0?"BAT --":charging?"CHARGING":"IDLE",1142,35);
  if (percentLeft>=0) {
    char info[32];
    if (charging) snprintf(info,sizeof info,"%d%%   %d mA",percentLeft,-packMilliAmps());
    else snprintf(info,sizeof info,"BAT %d%%",percentLeft);
    lcd.setTextSize(2);
    lcd.drawString(info,1142,66);
  }
}

static void powerBar(int h,int m,int s,bool wide) {
  auto &lcd=M5.Display;
  int x=PANEL_X+1, w=1280-x;
  uint16_t bg=lcd.color565(11,18,30), fg=lcd.color565(190,215,235);
  char line[112]={},detail[128]={},bat[12]="--",life[12],until[12],mode[32]={};
  int delta=nextSeconds(h,m,s);
  int minutes=-1;
  bool shortBattery=false;
  const char* state="OFF";
  bool deep=idleIndex && !sleepFault;
  bool learning=deep && rateCount<3;
  if (percentLeft>=0) snprintf(bat,sizeof bat,"%d%%",percentLeft);
  if (!deep) strcpy(mode,"AWAKE");
  else if (learning) snprintf(mode,sizeof mode,"LEARN %d/3",rateCount);
  else snprintf(mode,sizeof mode,"DEEP %.1f%%/h",lossPerHour);
  if (percentLeft<0) state="NO DATA";
  else if (chargingNow()) {
    state="CHARGING";
    fg=lcd.color565(87,247,155);
  } else if (watts<0.05f) state="IDLE";
  else {
    float activeRate=100.0f*std::max<float>(2.6f,watts)/(packWh*0.85f);
    float restRate=!deep?activeRate:(learning?100.0f*standbyBudgetW/(packWh*0.85f):lossPerHour);
    float reserve=100.0f*0.35f/(packWh*0.85f);
    float available=std::max<float>(0,percentLeft-reserve);
    float awakeHours=deep?(idleSeconds[idleIndex]+90)/3600.0f:0;
    float runtime=available<=activeRate*awakeHours?available/activeRate:
                  awakeHours+(available-awakeHours*activeRate)/restRate;
    minutes=(int)floorf(runtime*60);
    // Compare the unrounded duration, and warn only during battery discharge.
    shortBattery=alarmEnabled && delta>0 && runtime*3600.0f<delta;
    if (delta>=0) {
      int required=(delta+59)/60;
      if (minutes<required) {
        state=learning && percentLeft>15 && delta>awakeHours*3600?"CHECK":"LOW BAT";
        fg=lcd.color565(255,115,90);
      } else if (minutes-required<std::max<int>(60,required/5) || percentLeft<=15) {
        state="LOW";fg=lcd.color565(255,200,80);
      } else if (learning) {
        state="EST OK";fg=lcd.color565(190,215,235);
      } else {
        state="OK";fg=lcd.color565(108,235,180);
      }
    }
  }
  durationLabel(life,minutes);
  durationLabel(until,delta<0?-1:(delta+59)/60);
  snprintf(line,sizeof line,"BAT %s   LEFT %s   %s %s   %s",bat,life,snoozeWaiting?"SNZ":"ALM",until,state);
  if (chargingNow()) snprintf(line,sizeof line,"BAT %s   CHARGING   %d mA",bat,-packMilliAmps());
  const char* source=manualTimeSet?"[MANUAL]":clockStatus;
  if (wide) {
    char last[40]="";
    if (lastDrop>0) snprintf(last,sizeof last,"   LAST -%d%% / %dh%02d",lastDrop,lastMinutes/60,lastMinutes%60);
    if (percentLeft>=0) snprintf(detail,sizeof detail,"%.2fV  %+.2fW   %s%s",volts,watts,sleepFault?"DEEP BLOCKED":mode,last);
    else strcpy(detail,"CHECK BATTERY");
  } else snprintf(detail,sizeof detail,"%s     %s",sleepFault?"DEEP BLOCKED":mode,source);
  lcd.setTextDatum(MC_DATUM);
  if (wide) {
    // Both readouts are below the active button area. Do not color BAT red.
    const uint16_t normal=lcd.color565(21,39,55);
    const uint16_t caption=lcd.color565(164,207,232);
    const uint16_t warning=lcd.color565(186,35,29);
    const bool charging=chargingNow();
    const bool idle=!charging && percentLeft>=0 && watts<0.05f;
    const uint16_t timeBg=charging?lcd.color565(5,88,57):shortBattery?warning:normal;
    lcd.fillRoundRect(56,564,258,108,14,normal);
    lcd.fillRoundRect(340,564,258,108,14,timeBg);
    lcd.setTextSize(3);
    lcd.setTextColor(caption,normal);
    lcd.drawString("BAT",185,588);
    lcd.setTextColor(charging?lcd.color565(145,255,193):shortBattery?TFT_WHITE:caption,timeBg);
    lcd.drawString(charging?"CHARGING":idle?"BATTERY":shortBattery?"! LEFT":"LEFT",469,588);
    lcd.setTextSize(6);
    lcd.setTextColor(TFT_WHITE,normal);
    lcd.drawString(bat,185,635);
    lcd.setTextColor(TFT_WHITE,timeBg);
    if (charging) {
      char amps[20];
      snprintf(amps,sizeof amps,"%d mA",-packMilliAmps());
      lcd.setTextSize(5);
      lcd.drawString(amps,469,635);
    } else lcd.drawString(idle?"IDLE":life,469,635);
    lcd.fillRect(645,682,635,38,bg);
    lcd.setTextSize(2);
    lcd.setTextColor(lcd.color565(175,194,214),bg);
    lcd.drawString(detail,962,701);
  } else {
    lcd.fillRect(x,682,w,38,bg);
    lcd.setTextSize(2);
    lcd.setTextColor(fg,bg);
    lcd.drawString(line,PANEL_X+275,693);
    lcd.setTextSize(1);
    lcd.setTextColor(lcd.color565(175,194,214),bg);
    lcd.drawString(detail,PANEL_X+275,711);
  }
}
static void drawAlarmRemainingBadge(int curHour, int curMinute, int curSecond) {
  auto &lcd = M5.Display;
  int remMin = calcMinutesUntilAlarm(curHour, curMinute, curSecond);
  int remH = remMin / 60;
  int remM = remMin % 60;

  uint16_t badgeBg = alarmEnabled ? lcd.color565(46, 22, 26) : lcd.color565(24, 28, 42);
  uint16_t badgeBd = alarmEnabled ? lcd.color565(220, 85, 85) : lcd.color565(75, 88, 120);
  lcd.fillRoundRect(56, 372, 542, 42, 10, badgeBg);
  lcd.drawRoundRect(56, 372, 542, 42, 10, badgeBd);

  char remBuf[48];
  if (remH > 0) {
    snprintf(remBuf, sizeof(remBuf), "IN %dh %02dm%s", remH, remM, alarmEnabled ? "" : " (OFF)");
  } else {
    snprintf(remBuf, sizeof(remBuf), "IN %d MIN%s", remM, alarmEnabled ? "" : " (OFF)");
  }
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(alarmEnabled ? lcd.color565(255, 125, 125) : lcd.color565(165, 180, 210), badgeBg);
  lcd.drawString(remBuf, 327, 393);
}

static void drawFullAlarmScreen(int curHour, int curMinute, int curSecond) {
  if (alarmDetailOpen) {
    drawAlarmDetailScreen(curHour, curMinute, curSecond);
    return;
  }

  auto &lcd = M5.Display;
  uint16_t bgScreen = lcd.color565(10, 12, 20);
  uint16_t cardBg   = lcd.color565(18, 22, 36);
  lcd.fillScreen(bgScreen);

  lcd.setTextDatum(ML_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(lcd.color565(255, 95, 95), bgScreen);
  lcd.drawString("ALARM", 32, 38);

  drawAlarmScreenClock(curHour, curMinute, curSecond);

  lcd.fillRoundRect(796, 12, 220, 52, 12, lcd.color565(120, 65, 175));
  lcd.drawRoundRect(796, 12, 220, 52, 12, lcd.color565(210, 175, 255));
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(TFT_WHITE);
  lcd.drawString("DETAIL", 906, 38);

  lcd.fillRoundRect(1030, 12, 220, 52, 12, lcd.color565(45, 95, 185));
  lcd.drawRoundRect(1030, 12, 220, 52, 12, lcd.color565(140, 195, 255));
  lcd.drawString("DONE", 1140, 38);

  lcd.fillRoundRect(30, 78, 595, 618, 16, cardBg);
  lcd.drawRoundRect(30, 78, 595, 618, 16, lcd.color565(65, 78, 112));

  int aVals[2] = {alarmHour, alarmMinute};
  const char* aLbl[2] = {"HOUR", "MINUTE"};
  for (int i = 0; i < 2; i++) {
    int bx = 56 + i * 282;
    bool sel = (alarmField == i);
    uint16_t boxBg = sel ? lcd.color565(62, 26, 26) : lcd.color565(26, 30, 48);
    uint16_t boxBd = sel ? lcd.color565(255, 85, 85) : lcd.color565(80, 94, 130);

    lcd.setTextDatum(TC_DATUM);
    lcd.setTextSize(2);
    lcd.setTextColor(sel ? lcd.color565(255, 140, 140) : lcd.color565(160, 175, 205), cardBg);
    lcd.drawString(aLbl[i], bx + 124, 92);

    lcd.fillRoundRect(bx, 118, 248, 134, 14, boxBg);
    lcd.drawRoundRect(bx, 118, 248, 134, 14, boxBd);
    if (sel) lcd.drawRoundRect(bx + 1, 119, 246, 132, 13, boxBd);

    char buf[8];
    snprintf(buf, sizeof(buf), "%02d", aVals[i]);
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(7);
    lcd.setTextColor(sel ? lcd.color565(255, 130, 130) : TFT_WHITE);
    lcd.drawString(buf, bx + 124, 185);

    lcd.fillRoundRect(bx, 264, 118, 94, 12, lcd.color565(34, 42, 66));
    lcd.drawRoundRect(bx, 264, 118, 94, 12, lcd.color565(115, 132, 175));
    {
      int cx = bx + 59;
      int cy = 311;
      lcd.fillTriangle(cx, cy - 22, cx - 26, cy + 20, cx + 26, cy + 20, TFT_WHITE);
    }

    lcd.fillRoundRect(bx + 130, 264, 118, 94, 12, lcd.color565(34, 42, 66));
    lcd.drawRoundRect(bx + 130, 264, 118, 94, 12, lcd.color565(115, 132, 175));
    {
      int cx = bx + 189;
      int cy = 311;
      lcd.fillTriangle(cx, cy + 22, cx - 26, cy - 20, cx + 26, cy - 20, TFT_WHITE);
    }
  }

  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(6);
  lcd.setTextColor(lcd.color565(180, 190, 215), cardBg);
  lcd.drawString(":", 327, 185);

  drawAlarmRemainingBadge(curHour, curMinute, curSecond);

  uint16_t onBg  = alarmEnabled ? lcd.color565(205, 35, 35) : lcd.color565(30, 35, 50);
  uint16_t onBd  = alarmEnabled ? lcd.color565(255, 160, 160) : lcd.color565(90, 102, 135);
  lcd.fillRoundRect(56, 426, 258, 126, 16, onBg);
  lcd.drawRoundRect(56, 426, 258, 126, 16, onBd);
  if (alarmEnabled) lcd.drawRoundRect(57, 427, 256, 124, 15, onBd);
  lcd.setTextSize(4);
  lcd.setTextColor(TFT_WHITE);
  lcd.drawString("ALARM", 185, 464);
  lcd.drawString("ON",    185, 513);

  uint16_t offBg = !alarmEnabled ? lcd.color565(55, 65, 92) : lcd.color565(30, 35, 50);
  uint16_t offBd = !alarmEnabled ? lcd.color565(165, 180, 220) : lcd.color565(90, 102, 135);
  lcd.fillRoundRect(340, 426, 258, 126, 16, offBg);
  lcd.drawRoundRect(340, 426, 258, 126, 16, offBd);
  if (!alarmEnabled) lcd.drawRoundRect(341, 427, 256, 124, 15, offBd);
  lcd.setTextColor(!alarmEnabled ? TFT_WHITE : lcd.color565(175, 185, 210));
  lcd.drawString("ALARM", 469, 464);
  lcd.drawString("OFF",   469, 513);

  lcd.fillRoundRect(645, 78, 605, 618, 16, cardBg);
  lcd.drawRoundRect(645, 78, 605, 618, 16, lcd.color565(65, 78, 112));

  char kpBuf[32];
  if (keypadCount == 0) {
    snprintf(kpBuf, sizeof(kpBuf), "KEYPAD: HHMM");
  } else {
    char d0 = (keypadCount >= 1) ? ('0' + keypadDigits[0]) : '_';
    char d1 = (keypadCount >= 2) ? ('0' + keypadDigits[1]) : '_';
    char d2 = (keypadCount >= 3) ? ('0' + keypadDigits[2]) : '_';
    char d3 = (keypadCount >= 4) ? ('0' + keypadDigits[3]) : '_';
    snprintf(kpBuf, sizeof(kpBuf), "INPUT: %c%c:%c%c", d0, d1, d2, d3);
  }
  lcd.fillRoundRect(672, 96, 551, 56, 10, lcd.color565(24, 28, 44));
  lcd.drawRoundRect(672, 96, 551, 56, 10, lcd.color565(85, 100, 140));
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(lcd.color565(255, 225, 100), lcd.color565(24, 28, 44));
  lcd.drawString(kpBuf, 947, 124);

  const char* keys[12] = {
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "CLR", "0", "OK"
  };
  for (int k = 0; k < 12; k++) {
    int col = k % 3;
    int row = k / 3;
    int kx = 672 + col * 188;
    int ky = 168 + row * 128;
    int kw = 175;
    int kh = 114;

    uint16_t kBg = lcd.color565(32, 38, 58);
    uint16_t kBd = lcd.color565(110, 125, 165);
    uint16_t kFg = TFT_WHITE;
    if (k == 9) {
      kBg = lcd.color565(62, 34, 34);
      kBd = lcd.color565(190, 95, 95);
    } else if (k == 11) {
      kBg = lcd.color565(35, 130, 75);
      kBd = lcd.color565(120, 245, 160);
    }

    lcd.fillRoundRect(kx, ky, kw, kh, 14, kBg);
    lcd.drawRoundRect(kx, ky, kw, kh, 14, kBd);
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(4);
    lcd.setTextColor(kFg);
    lcd.drawString(keys[k], kx + kw / 2, ky + kh / 2);
  }
}

// ============================================================
// 手動時刻設定ダイアログ描画（panelView == 1）
// ============================================================
static void drawTimeSetDialog() {
  auto &lcd = M5.Display;
  uint16_t bgPanel = lcd.color565(12, 14, 24);
  lcd.fillRect(PANEL_X, 0, PANEL_W, 720, bgPanel);
  lcd.drawFastVLine(PANEL_X, 0, 720, lcd.color565(50, 58, 85));

  lcd.setTextDatum(TC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(lcd.color565(255, 225, 100), bgPanel);
  lcd.drawString("SET TIME (24H)", PANEL_X + PANEL_W / 2, 32);

  int vals[3] = {editHour, editMinute, editSecond};
  const char* labels[3] = {"HOUR", "MIN", "SEC"};
  for (int i = 0; i < 3; i++) {
    int bx = PANEL_X + 35 + i * 170;
    int by = 185;
    bool sel = (editField == i);
    uint16_t boxBg = sel ? lcd.color565(55, 38, 25) : lcd.color565(24, 28, 44);
    uint16_t boxBd = sel ? lcd.color565(255, 105, 45) : lcd.color565(75, 88, 120);

    lcd.setTextSize(2);
    lcd.setTextColor(sel ? lcd.color565(255, 180, 90) : lcd.color565(150, 165, 195), bgPanel);
    lcd.drawString(labels[i], bx + 72, by - 34);

    lcd.fillRoundRect(bx, by, 144, 105, 12, boxBg);
    lcd.drawRoundRect(bx, by, 144, 105, 12, boxBd);
    char numBuf[8];
    snprintf(numBuf, sizeof(numBuf), "%02d", vals[i]);
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(5);
    lcd.setTextColor(sel ? lcd.color565(255, 245, 160) : TFT_WHITE);
    lcd.drawString(numBuf, bx + 72, by + 54);
    lcd.setTextDatum(TC_DATUM);
  }

  struct StepBtn { int x; int w; const char* lbl; };
  StepBtn sbtns[4] = {
    {PANEL_X + 30,  112, "-10"},
    {PANEL_X + 154, 112, "-1"},
    {PANEL_X + 284, 112, "+1"},
    {PANEL_X + 408, 112, "+10"},
  };
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  for (int i = 0; i < 4; i++) {
    lcd.fillRoundRect(sbtns[i].x, 335, sbtns[i].w, 76, 10, lcd.color565(32, 38, 58));
    lcd.drawRoundRect(sbtns[i].x, 335, sbtns[i].w, 76, 10, lcd.color565(110, 125, 165));
    lcd.setTextColor(TFT_WHITE);
    lcd.drawString(sbtns[i].lbl, sbtns[i].x + sbtns[i].w / 2, 373);
  }

  lcd.fillRoundRect(PANEL_X + 35, 475, 225, 76, 12, lcd.color565(45, 50, 70));
  lcd.drawRoundRect(PANEL_X + 35, 475, 225, 76, 12, lcd.color565(110, 120, 150));
  lcd.setTextColor(lcd.color565(210, 220, 240));
  lcd.drawString("CANCEL", PANEL_X + 147, 513);

  lcd.fillRoundRect(PANEL_X + 290, 475, 225, 76, 12, lcd.color565(35, 145, 75));
  lcd.drawRoundRect(PANEL_X + 290, 475, 225, 76, 12, lcd.color565(120, 245, 160));
  lcd.setTextColor(TFT_WHITE);
  lcd.drawString("SET RTC", PANEL_X + 402, 513);
}

// ============================================================
// 右側サイドパネル描画（REV / LOCK / SHUF / ALM / TIME / FULL 特大6ボタン）
// ============================================================
static void drawDigitalClockBanner(int hour, int minute, int second) {
  if (clockBannerSpr.width() != BANNER_W || clockBannerSpr.height() != BANNER_H) {
    clockBannerSpr.setPsram(true);
    clockBannerSpr.setColorDepth(16);
    clockBannerSpr.createSprite(BANNER_W, BANNER_H);
  }

  uint16_t clockBg = M5.Display.color565(6, 8, 16);
  clockBannerSpr.fillScreen(clockBg);

  char timeBuf[16];
  snprintf(timeBuf, sizeof(timeBuf), "%02d:%02d:%02d", hour, minute, second);

  clockBannerSpr.setTextDatum(MC_DATUM);
  clockBannerSpr.setTextSize(7);
  clockBannerSpr.setTextColor(TFT_WHITE, clockBg);
  clockBannerSpr.drawString(timeBuf, BANNER_W / 2, BANNER_H / 2);

  M5Canvas zoomedBanner(&M5.Display);
  zoomedBanner.setPsram(true);
  zoomedBanner.setColorDepth(16);
  zoomedBanner.createSprite(BANNER_W, BANNER_H);
  zoomedBanner.fillScreen(clockBg);
  clockBannerSpr.pushRotateZoom(&zoomedBanner, BANNER_W * 0.5f, BANNER_H * 0.5f, 0.0f, 1.54f, 1.12f);
  zoomedBanner.pushSprite(&M5.Display, BANNER_X, 0);
  zoomedBanner.deleteSprite();

  uint16_t subBg = M5.Display.color565(16, 10, 14);
  M5.Display.fillRect(PANEL_X + 1, BANNER_H, PANEL_W - 1, ALM_SUB_H, subBg);
  if (snoozeWaiting) {
    char almBuf[36];
    snprintf(almBuf, sizeof(almBuf), "SNZ %02d:%02d (%d/%d)",
             snoozeDispHour, snoozeDispMin, ringCountSoFar + 1, snoozeMaxRings);
    M5.Display.setTextDatum(MC_DATUM);
    M5.Display.setTextSize(3);
    M5.Display.setTextColor(M5.Display.color565(255, 110, 60), subBg);
    M5.Display.drawString(almBuf, PANEL_X + PANEL_W / 2, BANNER_H + ALM_SUB_H / 2);
  } else if (alarmEnabled) {
    char almBuf[36];
    if (snoozeMaxRings > 1) {
      snprintf(almBuf, sizeof(almBuf), "ALM %02d:%02d (%dm/%dx)",
               alarmHour, alarmMinute, snoozeIntervalMin, snoozeMaxRings);
    } else {
      snprintf(almBuf, sizeof(almBuf), "ALM %02d:%02d", alarmHour, alarmMinute);
    }
    M5.Display.setTextDatum(MC_DATUM);
    M5.Display.setTextSize(3);
    M5.Display.setTextColor(M5.Display.color565(255, 55, 55), subBg);
    M5.Display.drawString(almBuf, PANEL_X + PANEL_W / 2, BANNER_H + ALM_SUB_H / 2);
  }
  M5.Display.drawFastHLine(PANEL_X, HEADER_BOT, PANEL_W, M5.Display.color565(60, 72, 105));
}

static void drawSidePanel(int hour, int minute, int second) {
  if (panelView == 1) {
    drawTimeSetDialog();
    return;
  }

  auto &lcd = M5.Display;
  uint16_t bgPanel = lcd.color565(12, 14, 24);
  static constexpr int BODY_TOP = HEADER_BOT + 1;
  lcd.fillRect(PANEL_X, BODY_TOP, PANEL_W, 720 - BODY_TOP, bgPanel);
  lcd.drawFastVLine(PANEL_X, 0, 720, lcd.color565(50, 58, 85));

  drawDigitalClockBanner(hour, minute, second);

  char titleBuf[44];
  snprintf(titleBuf, sizeof(titleBuf), "#%03d %s", currentIdx + 1, GAMES[currentIdx].name);
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextSize(3);
  lcd.setTextColor(lcd.color565(255, 225, 100), bgPanel);
  lcd.drawString(titleBuf, PANEL_X + PANEL_W / 2, 186);

  struct BigBtn { const char* label; const char* sub; bool active; uint16_t actCol; uint16_t baseCol; };
  BigBtn bigBtns[6] = {
    {"REV",                      "PREVIOUS GAME", false,        lcd.color565(217, 119, 6), lcd.color565(30, 36, 54)},
    {autoMode ? "AUTO" : "LOCK", autoMode ? "1 MIN CHANGE" : "GAME FIXED", !autoMode, lcd.color565(217, 119, 6), lcd.color565(30, 36, 54)},
    {"SHUF",                     "RANDOM GAME",   false,        lcd.color565(217, 119, 6), lcd.color565(30, 36, 54)},
    {alarmEnabled ? "ALM:ON" : "ALM", alarmEnabled ? "ALARM & SNOOZE" : "ALARM OFF", alarmEnabled, lcd.color565(190, 35, 35), lcd.color565(42, 26, 36)},
    {"TIME",                     "SET CLOCK",     false,        lcd.color565(45, 95, 185), lcd.color565(28, 40, 66)},
    {"FULL",                     "FULLSCREEN",    false,        lcd.color565(45, 95, 185), lcd.color565(34, 66, 128)},
  };

  for (int i = 0; i < 6; i++) {
    int col = i % 2;
    int row = i / 2;
    int bx = PANEL_X + 20 + col * 260;
    int by = 218 + row * 120;
    int bw = 250;
    int bh = 108;

    uint16_t bg = bigBtns[i].active ? bigBtns[i].actCol : bigBtns[i].baseCol;
    uint16_t fg = (bigBtns[i].active && bigBtns[i].actCol == lcd.color565(217, 119, 6)) ? TFT_BLACK : TFT_WHITE;
    uint16_t subFg = (fg == TFT_BLACK) ? lcd.color565(40, 25, 5) : lcd.color565(175, 195, 225);

    lcd.fillRoundRect(bx, by, bw, bh, 14, bg);
    lcd.drawRoundRect(bx, by, bw, bh, 14, lcd.color565(110, 125, 165));
    lcd.setTextDatum(MC_DATUM);
    lcd.setTextSize(4);
    lcd.setTextColor(fg);
    lcd.drawString(bigBtns[i].label, bx + bw / 2, by + 44);
    lcd.setTextSize(1);
    lcd.setTextColor(subFg);
    lcd.drawString(bigBtns[i].sub, bx + bw / 2, by + 84);
  }

  const unsigned sec = idleSeconds[idleIndex];
  char timeout[16];
  if (!sec) strcpy(timeout, "OFF");
  else if (sec < 60) snprintf(timeout, sizeof timeout, "%u SEC", sec);
  else snprintf(timeout, sizeof timeout, "%u MIN", sec / 60);
  const char* titles[] = {"SCROLL", "FLIP", "DEEP SLEEP"};
  const char* values[] = {scrollVertical ? "VERTICAL" : "HORIZONTAL",
                          upsideDown ? "INVERTED" : "NORMAL", timeout};
  lcd.setTextDatum(MC_DATUM);
  for (int i = 0; i < 3; ++i) {
    int x = PANEL_X + 20 + i * 174;
    bool active = i == 0 ? !scrollVertical : i == 1 ? upsideDown : sec != 0;
    uint16_t bg = !active ? lcd.color565(28,34,52) :
                  i == 2 ? lcd.color565(14,86,82) : lcd.color565(150,76,6);
    lcd.fillRoundRect(x, 588, 162, 92, 14, bg);
    lcd.drawRoundRect(x, 588, 162, 92, 14, lcd.color565(95,110,150));
    lcd.setTextSize(2);
    lcd.setTextColor(lcd.color565(210,226,245));
    lcd.drawString(titles[i], x + 81, 615);
    lcd.setTextColor(TFT_WHITE);
    lcd.setTextSize(i == 2 ? 3 : 2);
    lcd.drawString(values[i], x + 81, 650);
  }

  powerBar(hour,minute,second,false);
}

// ============================================================
// ▲ / ▼ ステップ適用（長押し連続送り対応）
// ============================================================
static void applyStepDelta(int field, int delta) {
  if (field == 0) alarmHour = imod_pos(alarmHour + delta, 24);
  else alarmMinute = imod_pos(alarmMinute + delta, 60);
  keypadCount = 0;
  markAlarmEditedAndAutoOn();
  needAlarmRedraw = true;
}

static void commitKeypadDigits() {
  if (keypadCount == 0) return;
  int h = 0, m = 0;
  if (keypadCount == 1) {
    h = keypadDigits[0];
    m = 0;
  } else if (keypadCount == 2) {
    h = keypadDigits[0] * 10 + keypadDigits[1];
    m = 0;
  } else if (keypadCount == 3) {
    h = keypadDigits[0];
    m = keypadDigits[1] * 10 + keypadDigits[2];
  } else {
    h = keypadDigits[0] * 10 + keypadDigits[1];
    m = keypadDigits[2] * 10 + keypadDigits[3];
  }
  alarmHour = imod_pos(h, 24);
  alarmMinute = imod_pos(m, 60);
  keypadCount = 0;
  markAlarmEditedAndAutoOn();
  needAlarmRedraw = true;
}

// ============================================================
// タッチ処理：アラーム詳細設定画面（alarmDetailOpen == true）
// ============================================================
static void handleAlarmDetailTouch(int tx, int ty) {
  if (ty <= 70 && tx >= 865) {
    previewPlaying = false;
    M5.Speaker.stop();
    alarmDetailOpen = false;
    needAlarmRedraw = true;
    return;
  }

  if (tx >= 52 && tx <= 596 && ty >= 134 && ty <= 636) {
    int col = (tx - 52) / 284;
    int row = (ty - 134) / 130;
    if (col >= 0 && col < 2 && row >= 0 && row < 4) {
      int idx = row * 2 + col;
      if (idx < NUM_TONES) {
        alarmTone = idx;
        markAlarmEditedAndAutoOn();
        startToneCyclePreview(alarmTone);
        needAlarmRedraw = true;
        return;
      }
    }
  }

  if (ty >= 130 && ty <= 204 && tx >= 674 && tx <= 1230) {
    int intOpts[5] = {1, 3, 5, 10, 15};
    for (int i = 0; i < 5; i++) {
      int bx = 674 + i * 112;
      if (tx >= bx && tx <= bx + 104) {
        snoozeIntervalMin = intOpts[i];
        markAlarmEditedAndAutoOn();
        needAlarmRedraw = true;
        return;
      }
    }
  }

  if (ty >= 256 && ty <= 330 && tx >= 674 && tx <= 1230) {
    int maxOpts[5] = {1, 2, 3, 5, 99};
    for (int i = 0; i < 5; i++) {
      int bx = 674 + i * 112;
      if (tx >= bx && tx <= bx + 104) {
        snoozeMaxRings = maxOpts[i];
        markAlarmEditedAndAutoOn();
        needAlarmRedraw = true;
        return;
      }
    }
  }

  if (ty >= 352 && ty <= 432 && tx >= 674 && tx <= 1226) {
    snoozeRotateTone = !snoozeRotateTone;
    markAlarmEditedAndAutoOn();
    needAlarmRedraw = true;
    return;
  }

  if (tx >= 674 && tx <= 1214 && ty >= 490 && ty <= 668) {
    int col = (tx - 674) / 282;
    int row = (ty - 490) / 96;
    if (col >= 0 && col < 2 && row >= 0 && row < 2) {
      int vals[4] = {0, 64, 150, 255};
      alarmVolume = vals[row * 2 + col];
      markAlarmEditedAndAutoOn();
      startToneCyclePreview(alarmTone);
      needAlarmRedraw = true;
      return;
    }
  }
}

// ============================================================
// タッチ処理：全画面アラーム基本画面（左: 時刻/下に▲▼/ON-OFF, 右: テンキー + DETAIL）
// ============================================================
static void handleFullAlarmTouch() {
  auto td = M5.Touch.getDetail();
  uint32_t nowMs = millis();

  if (holdStepActive) {
    if (!td.isPressed() && !td.isHolding()) {
      holdStepActive = false;
    } else if (nowMs - holdStartMs > 420 && nowMs - lastHoldRepeatMs >= 110) {
      lastHoldRepeatMs = nowMs;
      applyStepDelta(holdStepField, holdStepDelta);
    }
  }

  if (!td.wasPressed()) return;
  int tx = td.x, ty = td.y;

  if (alarmDetailOpen) {
    handleAlarmDetailTouch(tx, ty);
    return;
  }

  if (ty <= 70 && tx >= 792 && tx <= 1020) {
    alarmDetailOpen = true;
    needAlarmRedraw = true;
    return;
  }

  if (ty <= 70 && tx >= 1025) {
    previewPlaying = false;
    holdStepActive = false;
    M5.Speaker.stop();
    saveSettingsToNVS();
    alarmScreenOpen = false;
    alarmDetailOpen = false;
    fullScreenMode = false;
    panelView = 0;
    needFullRedraw = true;
    needPanelRedraw = true;
    return;
  }

  for (int i = 0; i < 2; i++) {
    int bx = 56 + i * 282;
    if (ty >= 116 && ty <= 254 && tx >= bx && tx <= bx + 248) {
      alarmField = i;
      needAlarmRedraw = true;
      return;
    }
    if (ty >= 262 && ty <= 360) {
      if (tx >= bx && tx <= bx + 118) {
        alarmField = i;
        applyStepDelta(i, +1);
        holdStepActive = true;
        holdStepField = i;
        holdStepDelta = +1;
        holdStartMs = nowMs;
        lastHoldRepeatMs = nowMs;
        return;
      }
      if (tx >= bx + 130 && tx <= bx + 248) {
        alarmField = i;
        applyStepDelta(i, -1);
        holdStepActive = true;
        holdStepField = i;
        holdStepDelta = -1;
        holdStartMs = nowMs;
        lastHoldRepeatMs = nowMs;
        return;
      }
    }
  }

  if (ty >= 426 && ty < 552) {
    if (tx >= 56 && tx <= 314) {
      alarmEnabled = true;
      lastAlarmTriggerMinKey = -1;
      snoozeWaiting = false;
      ringCountSoFar = 0;
      saveSettingsToNVS();
      needAlarmRedraw = true;
      return;
    }
    if (tx >= 340 && tx <= 598) {
      alarmEnabled = false;
      alarmRinging = false;
      snoozeWaiting = false;
      ringCountSoFar = 0;
      previewPlaying = false;
      M5.Speaker.stop();
      saveSettingsToNVS();
      needAlarmRedraw = true;
      return;
    }
  }

  if (tx >= 672 && tx <= 1235 && ty >= 168 && ty <= 672) {
    int col = (tx - 672) / 188;
    int row = (ty - 168) / 128;
    if (col >= 0 && col < 3 && row >= 0 && row < 4) {
      int k = row * 3 + col;
      if (k == 9) {
        keypadCount = 0;
        needAlarmRedraw = true;
        return;
      }
      if (k == 11) {
        commitKeypadDigits();
        return;
      }
      int digit = 0;
      if (k >= 0 && k <= 8) digit = k + 1;
      else if (k == 10) digit = 0;

      if (keypadCount < 4) {
        keypadDigits[keypadCount++] = digit;
        if (keypadCount == 4) {
          commitKeypadDigits();
        } else {
          needAlarmRedraw = true;
        }
      }
      return;
    }
  }
}

// ============================================================
// タッチ処理：左ブラウザ（ドラッグスクロール＆タップ選択）
// ============================================================
static void handleBrowserTouch() {
  auto td = M5.Touch.getDetail();
  if (millis() < blockBrowserClickUntilMs) {
    if (td.wasReleased()) {
      isDragging = false;
      didScroll = false;
    }
    return;
  }

  if (td.wasPressed()) {
    isDragging = true;
    didScroll = false;
    dragStartX = dragLastX = td.x;
    dragStartY = dragLastY = td.y;
    dragMovedDist = 0;
    touchDownMs = millis();
    return;
  }

  if (isDragging && (td.isHolding() || td.isPressed())) {
    int stepDx = td.x - dragLastX;
    int stepDy = td.y - dragLastY;
    dragLastX = td.x;
    dragLastY = td.y;
    dragMovedDist += std::abs(stepDx) + std::abs(stepDy);

    if (dragMovedDist > 14) {
      didScroll = true;
      int maxS = scrollVertical ? MAX_V_SCROLL : MAX_H_SCROLL;
      int delta = scrollVertical ? -stepDy : -stepDx;
      int nextPx = std::max(0, std::min(maxS, browseScrollPx + delta));
      if (nextPx != browseScrollPx) {
        browseScrollPx = nextPx;
        needBrowserRedraw = true;
      }
    }
    return;
  }

  if (isDragging && td.wasReleased()) {
    int tx = td.x, ty = td.y;
    bool wasTap = (!didScroll && dragMovedDist <= 14 && (millis() - touchDownMs) < 1200);
    isDragging = false;
    didScroll = false;
    if (!wasTap) return;

    if (ty <= 62 && tx >= 860 && tx <= 1010) {
      scrollVertical = !scrollVertical;
      browseScrollPx = 0;
      saveSettingsToNVS();
      needBrowserRedraw = true;
      return;
    }

    if (ty <= 62 && tx >= 1025 && tx <= 1234) {
      leftBrowserOpen = false;
      fullScreenMode = true;
      needFullRedraw = true;
      return;
    }

    if (ty >= GRID_TOP) {
      for (int i = 0; i < NUM_GAMES; i++) {
        int cx, cy;
        getCardRect(i, cx, cy);
        if (tx >= cx && tx <= cx + CARD_W && ty >= cy && ty <= cy + CARD_H) {
          currentIdx = i;
          menuPage = i / 10;
          autoMode = false;
          gameStartMs = millis();
          saveSettingsToNVS();
          leftBrowserOpen = false;
          fullScreenMode = true;
          needFullRedraw = true;
          return;
        }
      }
    }
  }
}

// ============================================================
// 手動時刻設定ダイアログのタッチ処理（panelView == 1）
// ============================================================
static void handleTimeSetTouch(int tx, int ty) {
  if (ty >= 175 && ty <= 300) {
    for (int i = 0; i < 3; i++) {
      int bx = PANEL_X + 35 + i * 170;
      if (tx >= bx && tx <= bx + 144) {
        editField = i;
        needPanelRedraw = true;
        return;
      }
    }
  }

  if (ty >= 330 && ty <= 416) {
    int delta = 0;
    if (tx >= PANEL_X + 30 && tx <= PANEL_X + 142) delta = -10;
    else if (tx >= PANEL_X + 154 && tx <= PANEL_X + 266) delta = -1;
    else if (tx >= PANEL_X + 284 && tx <= PANEL_X + 396) delta = 1;
    else if (tx >= PANEL_X + 408 && tx <= PANEL_X + 520) delta = 10;

    if (delta != 0) {
      if (editField == 0) editHour = imod_pos(editHour + delta, 24);
      else if (editField == 1) editMinute = imod_pos(editMinute + delta, 60);
      else if (editField == 2) editSecond = imod_pos(editSecond + delta, 60);
      needPanelRedraw = true;
      return;
    }
  }

  if (ty >= 470 && ty <= 556) {
    if (tx >= PANEL_X + 35 && tx <= PANEL_X + 260) {
      panelView = 0;
      needPanelRedraw = true;
    } else if (tx >= PANEL_X + 290 && tx <= PANEL_X + 515) {
      applyManualTime(editHour, editMinute, editSecond);
      panelView = 0;
      needPanelRedraw = true;
    }
  }
}

// ============================================================
// メインタッチ入力ディスパッチ
// ============================================================
static void handleTouch(int curHour, int curMinute, int curSecond) {
  if (!alarmRinging && leftBrowserOpen) {
    handleBrowserTouch();
    return;
  }

  if (!alarmRinging && alarmScreenOpen) {
    handleFullAlarmTouch();
    return;
  }

  auto td = M5.Touch.getDetail();
  if (!td.wasPressed()) return;
  int tx = td.x, ty = td.y;

  if (alarmRinging) {
    alarmRinging = false;
    M5.Speaker.stop();
    if (alarmEnabled && ringCountSoFar < snoozeMaxRings) {
      snoozeWaiting = true;
      snoozeNextRingMs = millis() + (uint32_t)snoozeIntervalMin * 60000UL;
      int nextTotalMin = (curHour * 60 + curMinute + snoozeIntervalMin) % (24 * 60);
      snoozeDispHour = nextTotalMin / 60;
      snoozeDispMin  = nextTotalMin % 60;
      persistSnooze();
    } else {
      snoozeWaiting = false;
      ringCountSoFar = 0;
    }
    needFullRedraw = true;
    needPanelRedraw = true;
    needAlarmRedraw = true;
    return;
  }

  if (fullScreenMode) {
    float dx = tx - CX_FULL, dy = ty - CY_FULL;
    if (dx * dx + dy * dy <= 345.0f * 345.0f) {
      currentIdx = (currentIdx + 1) % NUM_GAMES;
      menuPage = currentIdx / 10;
      gameStartMs = millis();
      saveSettingsToNVS();
    } else if (tx < CX_FULL) {
      leftBrowserOpen = true;
      browseScrollPx = 0;
      isDragging = false;
      didScroll = false;
      blockBrowserClickUntilMs = millis() + 250;
      needBrowserRedraw = true;
    } else {
      fullScreenMode = false;
      panelView = 0;
      needFullRedraw = true;
      needPanelRedraw = true;
    }
    return;
  }

  if (tx < PANEL_X) {
    currentIdx = (currentIdx + 1) % NUM_GAMES;
    menuPage = currentIdx / 10;
    gameStartMs = millis();
    saveSettingsToNVS();
    needPanelRedraw = true;
    return;
  }

  if (panelView == 1) {
    handleTimeSetTouch(tx, ty);
    return;
  }

  if (ty >= 218 && ty <= 574 && tx >= PANEL_X + 20 && tx <= PANEL_X + 530) {
    int col = (tx - (PANEL_X + 20)) / 260;
    int row = (ty - 218) / 120;
    if (col >= 0 && col < 2 && row >= 0 && row < 3) {
      int btnIdx = row * 2 + col;
      if (btnIdx == 0) {
        currentIdx = (currentIdx - 1 + NUM_GAMES) % NUM_GAMES;
        menuPage = currentIdx / 10;
        gameStartMs = millis();
        saveSettingsToNVS();
      } else if (btnIdx == 1) {
        autoMode = !autoMode;
        saveSettingsToNVS();
      } else if (btnIdx == 2) {
        int next = currentIdx;
        while (next == currentIdx) next = random(NUM_GAMES);
        currentIdx = next;
        menuPage = currentIdx / 10;
        gameStartMs = millis();
        saveSettingsToNVS();
      } else if (btnIdx == 3) {
        alarmScreenOpen = true;
        alarmDetailOpen = false;
        keypadCount = 0;
        needAlarmRedraw = true;
        return;
      } else if (btnIdx == 4) {
        editHour = curHour;
        editMinute = curMinute;
        editSecond = curSecond;
        editField = 0;
        panelView = 1;
      } else if (btnIdx == 5) {
        fullScreenMode = true;
        needFullRedraw = true;
        return;
      }
      needPanelRedraw = true;
      return;
    }
  }

  if (ty >= 588 && ty < 680 && tx >= PANEL_X + 20) {
    int dx = tx - PANEL_X - 20;
    if (dx >= 522 || dx % 174 >= 162) return;
    int button = dx / 174;
    if (button == 0) {
      scrollVertical = !scrollVertical;
      browseScrollPx = 0;
    } else if (button == 1) {
      upsideDown = !upsideDown;
    } else {
      idleIndex = (idleIndex + 1) % idleCount;
    }
    saveSettingsToNVS();
    if (button == 1) applyScreenRotation();
    needPanelRedraw = true;
  }
}

// ============================================================
// setup & loop
// ============================================================
static int64_t lastSyncStamp=0;
static uint32_t lastSyncCheckMs=0;
static bool pendingRing=false;
static bool rtcUnsafe=false;
static void rememberSync() {
  int64_t stamp=rtcStamp();
  if (!ntpSynced || stamp<0 || strstr(clockStatus,"CHECK")) return;
  lastSyncStamp=stamp;
  prefs.begin("rclock100",false);
  prefs.putLong64("netAt",stamp);
  prefs.end();
}

static void bootClock() {
  int64_t now=rtcStamp();
  prefs.begin("rclock100",false);
  bool resume=prefs.getBool("asleep",false);
  bool slept=resume;
  int64_t due=prefs.getLong64("dueAt",0);
  int rings=prefs.getInt("prevRings",0);
  int64_t savedSnooze=prefs.getLong64("snzDue",0);
  if (!resume && alarmEnabled && now>=0 && savedSnooze>0 &&
      savedSnooze-now<=1800 && now-savedSnooze<=600) {
    due=savedSnooze;
    rings=prefs.getInt("snzDone",0);
    resume=true;
  }
  lastSyncStamp=prefs.getLong64("netAt",0);
  if (resume) prefs.putBool("asleep",false);
  prefs.end();
  learnAtBoot(slept,now,due);
  if (resume && now>=0) {
    if (esp_sleep_get_wakeup_cause()==ESP_SLEEP_WAKEUP_TIMER && due>now && due-now<=90) {
      screenOff=true;
      M5.Display.setBrightness(0);
    }
    clockStatus="[RTC WAKE]";
    if (alarmEnabled && due>0 && due-now<=86400 && now-due<=600) {
      if (now>=due) {
        pendingRing=true;
        ringCountSoFar=rings;
      } else if (rings>0) {
        snoozeWaiting=true;
        ringCountSoFar=rings;
        snoozeNextRingMs=millis()+(uint32_t)(due-now)*1000UL;
        snoozeDispHour=(due/3600)%24;
        snoozeDispMin=(due/60)%60;
      }
    }
    return;
  }
  // Do not delay an imminent alarm for networking, even on cold boot.
  if (now>=0 && alarmEnabled) {
    int diff=alarmHour*3600+alarmMinute*60-(int)(now%86400);
    if (diff<-59) diff+=86400;
    if (diff>=-59 && diff<=120) {clockStatus="[RTC]";return;}
  }
  syncTimeViaNTP();
  rememberSync();
  lastSyncCheckMs=millis();
  if (resume && now<0 && alarmEnabled && due>0) {
    int64_t corrected=rtcStamp();
    rtcUnsafe=corrected<0;
    if (rtcUnsafe || (corrected>=due && corrected-due<=600)) {
      pendingRing=true; ringCountSoFar=rings;
    } else if (rings>0 && corrected<due && due-corrected<=1800) {
      snoozeWaiting=true;ringCountSoFar=rings;
      snoozeNextRingMs=millis()+(uint32_t)(due-corrected)*1000UL;
      snoozeDispHour=(due/3600)%24; snoozeDispMin=(due/60)%60;
    }
  }
}

static void sleepClock(int h,int m,int s) {
  int left=nextSeconds(h,m,s);
  if (left>=0 && left<=90) return; // stay in dark standby until the alarm
  if (alarmEnabled && lastAlarmTriggerMinKey==h*60+m && !snoozeWaiting) return;
  int64_t now=rtcStamp();
  int drift=now<0 ? 86400 : abs((int)(now%86400)-(h*3600+m*60+s));
  if (rtcUnsafe || now<0 || (drift>2 && drift<86398)) {sleepFault=true;return;}
  int64_t due=0;
  int count=0;
  if (left>0) {
    int normal=alarmHour*3600+alarmMinute*60-(int)(now%86400);
    if (normal<=0) normal+=86400;
    if (snoozeWaiting && left<normal) count=ringCountSoFar;
    else left=normal;
    if (left<=90) return;
    due=now+left;
  }
  if (!prefs.begin("rclock100",false)) {sleepFault=true;return;}
  bool ok=prefs.putLong64("dueAt",due)==8 && prefs.putInt("prevRings",count)==4 &&
          prefs.putBool("asleep",true)>0;
  prefs.end();
  if (!ok) {sleepFault=true;return;}
  if (left>0 && esp_sleep_enable_timer_wakeup((uint64_t)(left-60)*1000000ULL)!=ESP_OK) {
    prefs.begin("rclock100",false);prefs.putBool("asleep",false);prefs.end();
    sleepFault=true;return;
  }
  M5.Speaker.stop();
  M5.Display.setBrightness(0);
  M5.Display.fillScreen(TFT_BLACK);
  if (left<0 || left>=7200) saveStart(now);
  delay(50);
  esp_deep_sleep_start();
}

void setup() {
  auto cfg = M5.config();
  cfg.output_power = true;
  M5.begin(cfg);
  M5.Speaker.begin();

  loadSettingsFromNVS();
  M5.Display.setBrightness(0);
  applyScreenRotation();
  M5.Display.fillScreen(TFT_BLACK);

  bootClock();
  if (!screenOff) M5.Display.setBrightness(NORMAL_BRIGHTNESS);
  sampleBattery();

  spr.setPsram(true);
  spr.setColorDepth(16);
  spr.createSprite(SIZE, SIZE);

  menuPage = currentIdx / 10;
  gameStartMs = millis();
  fallbackBaseMs = millis();
  lastActivityMs = millis();
}

static void redrawAfterWake() {
  needFullRedraw = needPanelRedraw = needBrowserRedraw = needAlarmRedraw = true;
  isDragging = didScroll = holdStepActive = false;
}

static void drawRingNotice(int h, int m) {
  auto &lcd = M5.Display;
  lcd.fillScreen(lcd.color565(48, 9, 14));
  lcd.setTextDatum(MC_DATUM);
  lcd.setTextColor(lcd.color565(255,180,100));
  lcd.setTextSize(5);
  char msg[40];
  snprintf(msg, sizeof msg, "ALARM  %d / %d", ringCountSoFar, snoozeMaxRings);
  lcd.drawString(msg, 640, 176);
  lcd.setTextColor(TFT_WHITE);
  lcd.setTextSize(14);
  snprintf(msg, sizeof msg, "%02d:%02d", h, m);
  lcd.drawString(msg, 640, 340);
  lcd.setTextSize(4);
  if (ringCountSoFar < snoozeMaxRings)
    snprintf(msg, sizeof msg, "TAP TO SNOOZE  +%d MIN", snoozeIntervalMin);
  else strcpy(msg, "TAP TO STOP");
  lcd.drawString(msg, 640, 540);
}

void loop() {
  M5.update();
  uint32_t nowMs = millis();

  auto touch = M5.Touch.getDetail();
  bool down = touch.wasPressed() || touch.isPressed() || touch.isHolding();
  bool touched = down || touch.wasReleased();
  if (touched) lastActivityMs = nowMs;
  if (screenOff && touched) ignoreWakeTouch = true;
  bool skipTouch = ignoreWakeTouch;
  if (!down) ignoreWakeTouch = false;

  // 消灯中はタッチを約25msごと、時計を約200msごとに確認する。
  static uint32_t lastCheck = 0;
  if (screenOff && !touched && nowMs - lastCheck < 200 &&
      !(snoozeWaiting && (int32_t)(nowMs - snoozeNextRingMs) >= 0)) {
    delay(25);
    return;
  }
  lastCheck = nowMs;
  int hour = 12, minute = 0, second = 0;
  readCurrentTime(hour, minute, second);

  int curMinKey = hour * 60 + minute;
  // 同じ分の再発火だけ防ぎ、翌日のアラームを有効にする。
  if (lastAlarmTriggerMinKey != curMinKey) lastAlarmTriggerMinKey = -1;
  bool alreadyRinging = alarmRinging;
  if (pendingRing) {
    pendingRing=false;
    lastAlarmTriggerMinKey=curMinKey;
    alarmRinging=true;
    ringCountSoFar++;
    lastBeepMs=0;
    beepStep=0;
  }
  if (!alarmRinging && alarmEnabled && hour == alarmHour && minute == alarmMinute && lastAlarmTriggerMinKey != curMinKey) {
    lastAlarmTriggerMinKey = curMinKey;
    snoozeWaiting = false;
    ringCountSoFar = 1;
    alarmRinging = true;
    lastBeepMs = 0;
    beepStep = 0;
    needFullRedraw = true;
    needPanelRedraw = true;
  }

  if (alarmEnabled && snoozeWaiting && !alarmRinging && (int32_t)(nowMs - snoozeNextRingMs) >= 0) {
    snoozeWaiting = false;
    ringCountSoFar++;
    alarmRinging = true;
    lastBeepMs = 0;
    beepStep = 0;
    needFullRedraw = true;
    needPanelRedraw = true;
  }

  if (!alreadyRinging && alarmRinging && ringCountSoFar>1) persistSnooze();
  updateAlarmSound(nowMs);

  if (alarmRinging) lastActivityMs = nowMs;
  if (screenOff && (touched || alarmRinging)) {
    screenOff = false;
    redrawAfterWake();
    M5.Display.setBrightness(NORMAL_BRIGHTNESS);
  }
  static uint32_t lastBattery=0;
  static int64_t previousStamp=-1;
  static bool ticking=false;
  static uint32_t lastTick=0;
  if (!alarmRinging && nowMs-lastBattery>=2000) {
    lastBattery=nowMs;
    int64_t stamp=rtcStamp();
    if (previousStamp>=0 && stamp>previousStamp) {ticking=true;lastTick=nowMs;}
    previousStamp=stamp;
    if (!screenOff) {
      sampleBattery();
      if (alarmScreenOpen) {
        if (!alarmDetailOpen) powerBar(hour,minute,second,true);
      } else if (fullScreenMode && !leftBrowserOpen) drawChargeIndicator();
      else if (!fullScreenMode && !leftBrowserOpen && panelView==0)
        powerBar(hour,minute,second,false);
      int left=nextSeconds(hour,minute,second);
      bool dueSync=stamp>=0 && (!lastSyncStamp || stamp-lastSyncStamp>=86400 || stamp<lastSyncStamp);
      if (dueSync && !manualTimeSet && !snoozeWaiting && !previewPlaying &&
          !touched && !alarmScreenOpen && !leftBrowserOpen && panelView==0 &&
          (left<0 || left>180) && nowMs-lastSyncCheckMs>= (lastSyncCheckMs?3600000UL:10000UL)
          && WIFI_SSID[0] && strcmp(WIFI_SSID,"YOUR_WIFI_SSID")!=0) {
        bool hadTime=ntpSynced;
        ntpSynced=false;
        syncTimeViaNTP();
        if (ntpSynced) rememberSync(); else ntpSynced=hadTime;
        lastSyncCheckMs=millis();
        redrawAfterWake();
        return;
      }
    }
  }
  uint32_t limitMs = idleSeconds[idleIndex] * 1000UL;
  if (!screenOff && !alarmRinging && !previewPlaying && limitMs &&
      nowMs - lastActivityMs >= limitMs) {
    sleepFault=false;
    if (ticking && nowMs-lastTick<6000) sleepClock(hour,minute,second);
    else sleepFault=true;
    screenOff = true;
    M5.Display.setBrightness(0);
    M5.Display.fillScreen(TFT_BLACK);
  }
  if (screenOff) {
    if (!sleepFault && !snoozeWaiting && lastAlarmTriggerMinKey<0 &&
        nextSeconds(hour,minute,second)>90) sleepClock(hour,minute,second);
    delay(25);
    return;
  }
  // 鳴り始めと同時のタッチで止めない。
  if (!skipTouch && (!alarmRinging || alreadyRinging))
    handleTouch(hour, minute, second);
  if (alarmRinging) {
    static int noticeMinute = -1;
    if (!ringNotice || noticeMinute != curMinKey) drawRingNotice(hour, minute);
    noticeMinute = curMinKey;
    ringNotice = true;
    delay(20);
    return;
  }
  if (ringNotice) {
    ringNotice = false;
    redrawAfterWake();
  }

  if (autoMode && minute != lastMinute) {
    if (lastMinute != -1) {
      currentIdx = (currentIdx + 1) % NUM_GAMES;
      menuPage = currentIdx / 10;
      gameStartMs = nowMs;
    }
    lastMinute = minute;
    if (!fullScreenMode && !leftBrowserOpen && !alarmScreenOpen && panelView == 0) {
      needPanelRedraw = true;
    }
  }

  if (alarmScreenOpen) {
    static int lastAlarmSec = -1;
    static int lastAlarmMinShown = -1;
    static bool lastAlarmEnShown = false;
    static int lastShownAlmH = -1, lastShownAlmM = -1;
    int curMinStamp = hour * 60 + minute;
    if (needAlarmRedraw) {
      drawFullAlarmScreen(hour, minute, second);
      if (!alarmDetailOpen) powerBar(hour,minute,second,true);
      needAlarmRedraw = false;
      lastAlarmSec = second;
      lastAlarmMinShown = curMinStamp;
      lastAlarmEnShown = alarmEnabled;
      lastShownAlmH = alarmHour;
      lastShownAlmM = alarmMinute;
    } else if (!alarmDetailOpen && (curMinStamp != lastAlarmMinShown || alarmEnabled != lastAlarmEnShown || alarmHour != lastShownAlmH || alarmMinute != lastShownAlmM)) {
      drawAlarmRemainingBadge(hour, minute, second);
      powerBar(hour,minute,second,true);
      lastAlarmMinShown = curMinStamp;
      lastAlarmEnShown = alarmEnabled;
      lastShownAlmH = alarmHour;
      lastShownAlmM = alarmMinute;
    }
    if (second != lastAlarmSec) {
      drawAlarmScreenClock(hour, minute, second);
      lastAlarmSec = second;
    }
    delay(20);
    return;
  }

  if (leftBrowserOpen) {
    if (needBrowserRedraw) {
      drawLeftBrowser();
      needBrowserRedraw = false;
    } else if (browseThumbCursor < NUM_GAMES) {
      for (int k = 0; k < 3 && browseThumbCursor < NUM_GAMES; k++, browseThumbCursor++) {
        if (!thumbReady[browseThumbCursor]) {
          ensureThumbnail(browseThumbCursor);
        }
      }
    }
    delay(16);
    return;
  }

  if (needFullRedraw) {
    M5.Display.fillScreen(TFT_BLACK);
    if (fullScreenMode) {drawFullEdgeHints();drawChargeIndicator();}
    needFullRedraw = false;
  }

  float localT = (nowMs - gameStartMs) / 1000.0f;
  PilDraw pd(spr);
  GAMES[currentIdx].draw(pd, localT);
  drawClockAndMask(pd, hour, minute, second, localT);

  if (fullScreenMode) {
    spr.pushRotateZoom(&M5.Display, CX_FULL, CY_FULL, 0.0f, ZOOM_FULL, ZOOM_FULL);
  } else {
    spr.pushRotateZoom(&M5.Display, CX_PANEL, CY_PANEL, 0.0f, ZOOM_PANEL, ZOOM_PANEL);
    static int lastSec = -1;
    if (needPanelRedraw) {
      drawSidePanel(hour, minute, second);
      needPanelRedraw = false;
      lastSec = second;
    } else if (panelView == 0 && second != lastSec) {
      drawDigitalClockBanner(hour, minute, second);
      lastSec = second;
    }
  }

  delay(33);
}
