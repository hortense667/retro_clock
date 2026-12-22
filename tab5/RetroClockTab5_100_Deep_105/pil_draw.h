#pragma once
#include <M5Unified.h>
#include <math.h>
#include <initializer_list>
#include <vector>

static constexpr int SIZE = 480;
static constexpr int CENTER = 240;
static constexpr int RADIUS = 238;
static constexpr int32_t NONE = -1;

struct Pt {
  float x, y;
  float operator[](int i) const { return i == 0 ? x : y; }
};
static inline int flr(float x) { return (int)floorf(x); }

static inline float fmod_pos(float n, float m) {
  float r = fmodf(n, m);
  return (r < 0.0f) ? (r + m) : r;
}

static inline int imod_pos(int n, int m) {
  int r = n % m;
  return (r < 0) ? (r + m) : r;
}

static inline int32_t rgb(int r, int g, int b) {
  if (r < 0) r = 0; else if (r > 255) r = 255;
  if (g < 0) g = 0; else if (g > 255) g = 255;
  if (b < 0) b = 0; else if (b > 255) b = 255;
  return (int32_t)(((r & 0xF8) << 8) | ((g & 0xFC) << 3) | (b >> 3));
}

struct PilDraw {
  M5Canvas &c;
  PilDraw(M5Canvas &canvas) : c(canvas) {}

  void thickLine(float x0, float y0, float x1, float y1, int32_t col, float w = 1.0f) {
    if (col < 0) return;
    if (w <= 1.5f) {
      c.drawLine((int)x0, (int)y0, (int)x1, (int)y1, (uint16_t)col);
      return;
    }
    float dx = x1 - x0, dy = y1 - y0;
    float len = sqrtf(dx * dx + dy * dy);
    if (len < 0.5f) {
      c.fillCircle((int)x0, (int)y0, (int)(w * 0.5f), (uint16_t)col);
      return;
    }
    float nx = -dy / len * (w * 0.5f);
    float ny =  dx / len * (w * 0.5f);
    c.fillTriangle((int)(x0 + nx), (int)(y0 + ny), (int)(x0 - nx), (int)(y0 - ny), (int)(x1 + nx), (int)(y1 + ny), (uint16_t)col);
    c.fillTriangle((int)(x0 - nx), (int)(y0 - ny), (int)(x1 - nx), (int)(y1 - ny), (int)(x1 + nx), (int)(y1 + ny), (uint16_t)col);
  }

  void rect(float x0, float y0, float x1, float y1, int32_t fill, int32_t outline = NONE, int width = 1) {
    int x = (int)fminf(x0, x1), y = (int)fminf(y0, y1);
    int w = (int)fabsf(x1 - x0), h = (int)fabsf(y1 - y0);
    if (w <= 0) w = 1;
    if (h <= 0) h = 1;
    if (fill >= 0) c.fillRect(x, y, w, h, (uint16_t)fill);
    if (outline >= 0) {
      for (int i = 0; i < width; i++) {
        c.drawRect(x + i, y + i, w - i * 2, h - i * 2, (uint16_t)outline);
      }
    }
  }

  void roundRect(float x0, float y0, float x1, float y1, int r, int32_t fill, int32_t outline = NONE, int width = 1) {
    int x = (int)fminf(x0, x1), y = (int)fminf(y0, y1);
    int w = (int)fabsf(x1 - x0), h = (int)fabsf(y1 - y0);
    if (w <= 0) w = 1;
    if (h <= 0) h = 1;
    if (fill >= 0) c.fillRoundRect(x, y, w, h, r, (uint16_t)fill);
    if (outline >= 0) {
      for (int i = 0; i < width; i++) {
        c.drawRoundRect(x + i, y + i, w - i * 2, h - i * 2, r, (uint16_t)outline);
      }
    }
  }

  void ellipse(float x0, float y0, float x1, float y1, int32_t fill, int32_t outline = NONE, int width = 1) {
    int cx = (int)((x0 + x1) * 0.5f), cy = (int)((y0 + y1) * 0.5f);
    int rx = (int)fmaxf(1.0f, fabsf(x1 - x0) * 0.5f);
    int ry = (int)fmaxf(1.0f, fabsf(y1 - y0) * 0.5f);
    if (fill >= 0) c.fillEllipse(cx, cy, rx, ry, (uint16_t)fill);
    if (outline >= 0) {
      for (int i = 0; i < width; i++) {
        c.drawEllipse(cx, cy, max(1, rx - i), max(1, ry - i), (uint16_t)outline);
      }
    }
  }

  void line(float x0, float y0, float x1, float y1, int32_t col, int width = 1) {
    thickLine(x0, y0, x1, y1, col, (float)width);
  }

  void polyline(const std::vector<Pt> &pts, int32_t col, int width = 1) {
    if (col < 0 || pts.size() < 2) return;
    for (size_t i = 0; i + 1 < pts.size(); i++) {
      thickLine(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, col, (float)width);
    }
  }

  void poly(const std::vector<Pt> &pts, int32_t fill, int32_t outline = NONE, int width = 1) {
    size_t n = pts.size();
    if (n < 3) return;
    if (fill >= 0) {
      for (size_t i = 1; i + 1 < n; i++) {
        c.fillTriangle((int)pts[0].x, (int)pts[0].y,
                       (int)pts[i].x, (int)pts[i].y,
                       (int)pts[i + 1].x, (int)pts[i + 1].y, (uint16_t)fill);
      }
    }
    if (outline >= 0) {
      for (size_t i = 0; i < n; i++) {
        const Pt &a = pts[i];
        const Pt &b = pts[(i + 1) % n];
        thickLine(a.x, a.y, b.x, b.y, outline, (float)width);
      }
    }
  }

  void pieslice(float x0, float y0, float x1, float y1, float startDeg, float endDeg, int32_t fill, int32_t outline = NONE, int width = 1) {
    int cx = (int)((x0 + x1) * 0.5f), cy = (int)((y0 + y1) * 0.5f);
    int r = (int)fmaxf(1.0f, (fabsf(x1 - x0) + fabsf(y1 - y0)) * 0.25f);
    if (fill >= 0) c.fillArc(cx, cy, r, 0, startDeg, endDeg, (uint16_t)fill);
    if (outline >= 0) c.drawArc(cx, cy, r, max(0, r - width), startDeg, endDeg, (uint16_t)outline);
  }

  void arc(float x0, float y0, float x1, float y1, float startDeg, float endDeg, int32_t col, int width = 1) {
    if (col < 0) return;
    int cx = (int)((x0 + x1) * 0.5f), cy = (int)((y0 + y1) * 0.5f);
    int r = (int)fmaxf(1.0f, (fabsf(x1 - x0) + fabsf(y1 - y0)) * 0.25f);
    c.fillArc(cx, cy, r, max(0, r - width), startDeg, endDeg, (uint16_t)col);
  }

  void point(float x, float y, int32_t col) {
    if (col >= 0) c.fillRect((int)x, (int)y, 2, 2, (uint16_t)col);
  }
};

struct GameEntry {
  const char* name;
  void (*draw)(PilDraw &d, float t);
};
