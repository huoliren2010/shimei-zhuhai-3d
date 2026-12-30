var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// node_modules/eventemitter3/index.js
var require_eventemitter3 = __commonJS({
  "node_modules/eventemitter3/index.js"(exports, module) {
    "use strict";
    var has = Object.prototype.hasOwnProperty;
    var prefix = "~";
    function Events() {
    }
    if (Object.create) {
      Events.prototype = /* @__PURE__ */ Object.create(null);
      if (!new Events().__proto__) prefix = false;
    }
    function EE(fn, context, once) {
      this.fn = fn;
      this.context = context;
      this.once = once || false;
    }
    function addListener(emitter, event, fn, context, once) {
      if (typeof fn !== "function") {
        throw new TypeError("The listener must be a function");
      }
      var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
      if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
      else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
      else emitter._events[evt] = [emitter._events[evt], listener];
      return emitter;
    }
    function clearEvent(emitter, evt) {
      if (--emitter._eventsCount === 0) emitter._events = new Events();
      else delete emitter._events[evt];
    }
    function EventEmitter2() {
      this._events = new Events();
      this._eventsCount = 0;
    }
    EventEmitter2.prototype.eventNames = function eventNames() {
      var names = [], events, name;
      if (this._eventsCount === 0) return names;
      for (name in events = this._events) {
        if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
      }
      if (Object.getOwnPropertySymbols) {
        return names.concat(Object.getOwnPropertySymbols(events));
      }
      return names;
    };
    EventEmitter2.prototype.listeners = function listeners(event) {
      var evt = prefix ? prefix + event : event, handlers = this._events[evt];
      if (!handlers) return [];
      if (handlers.fn) return [handlers.fn];
      for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
        ee[i] = handlers[i].fn;
      }
      return ee;
    };
    EventEmitter2.prototype.listenerCount = function listenerCount(event) {
      var evt = prefix ? prefix + event : event, listeners = this._events[evt];
      if (!listeners) return 0;
      if (listeners.fn) return 1;
      return listeners.length;
    };
    EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return false;
      var listeners = this._events[evt], len = arguments.length, args, i;
      if (listeners.fn) {
        if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
        switch (len) {
          case 1:
            return listeners.fn.call(listeners.context), true;
          case 2:
            return listeners.fn.call(listeners.context, a1), true;
          case 3:
            return listeners.fn.call(listeners.context, a1, a2), true;
          case 4:
            return listeners.fn.call(listeners.context, a1, a2, a3), true;
          case 5:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
          case 6:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
        }
        for (i = 1, args = new Array(len - 1); i < len; i++) {
          args[i - 1] = arguments[i];
        }
        listeners.fn.apply(listeners.context, args);
      } else {
        var length = listeners.length, j;
        for (i = 0; i < length; i++) {
          if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
          switch (len) {
            case 1:
              listeners[i].fn.call(listeners[i].context);
              break;
            case 2:
              listeners[i].fn.call(listeners[i].context, a1);
              break;
            case 3:
              listeners[i].fn.call(listeners[i].context, a1, a2);
              break;
            case 4:
              listeners[i].fn.call(listeners[i].context, a1, a2, a3);
              break;
            default:
              if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                args[j - 1] = arguments[j];
              }
              listeners[i].fn.apply(listeners[i].context, args);
          }
        }
      }
      return true;
    };
    EventEmitter2.prototype.on = function on(event, fn, context) {
      return addListener(this, event, fn, context, false);
    };
    EventEmitter2.prototype.once = function once(event, fn, context) {
      return addListener(this, event, fn, context, true);
    };
    EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return this;
      if (!fn) {
        clearEvent(this, evt);
        return this;
      }
      var listeners = this._events[evt];
      if (listeners.fn) {
        if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
          clearEvent(this, evt);
        }
      } else {
        for (var i = 0, events = [], length = listeners.length; i < length; i++) {
          if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
            events.push(listeners[i]);
          }
        }
        if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
        else clearEvent(this, evt);
      }
      return this;
    };
    EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
      var evt;
      if (event) {
        evt = prefix ? prefix + event : event;
        if (this._events[evt]) clearEvent(this, evt);
      } else {
        this._events = new Events();
        this._eventsCount = 0;
      }
      return this;
    };
    EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
    EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
    EventEmitter2.prefixed = prefix;
    EventEmitter2.EventEmitter = EventEmitter2;
    if ("undefined" !== typeof module) {
      module.exports = EventEmitter2;
    }
  }
});

// src/main.ts
import * as THREE6 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// src/shims/platform.ts
function setTouchControls(cfg) {
  const pf = window.pillowfort;
  if (pf?.setTouchControls) {
    pf.setTouchControls(cfg);
  }
}

// src/shims/audio.ts
function createAudio(opts = {}) {
  const key = opts.muteStorageKey ?? "audio_muted";
  let muted = false;
  try {
    muted = localStorage.getItem(key) === "1";
  } catch {
    muted = false;
  }
  const buffers = /* @__PURE__ */ new Map();
  const rawUrls = /* @__PURE__ */ new Map();
  const lastPlayed = /* @__PURE__ */ new Map();
  let ctx = null;
  let master = null;
  let bgmGain = null;
  let sfxGain = null;
  let bgmSource = null;
  const minGap = opts.defaultSfxMinGapMs ?? 35;
  function ensureCtx() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
    bgmGain = ctx.createGain();
    bgmGain.gain.value = opts.bgmVolume ?? 0.42;
    bgmGain.connect(master);
    sfxGain = ctx.createGain();
    sfxGain.gain.value = opts.sfxVolume ?? 0.78;
    sfxGain.connect(master);
    return ctx;
  }
  async function decodeTrack(name, url) {
    const c = ensureCtx();
    if (!c || buffers.has(name)) return;
    try {
      const res = await fetch(url);
      const arr = await res.arrayBuffer();
      buffers.set(name, await c.decodeAudioData(arr));
    } catch {
    }
  }
  const mgr = {
    get context() {
      return ctx;
    },
    get bgmGain() {
      return bgmGain;
    },
    async load(tracks) {
      for (const [k, u] of Object.entries(tracks)) {
        rawUrls.set(k, u);
      }
      if (ctx) {
        await Promise.all(Object.entries(tracks).map(([k, u]) => decodeTrack(k, u)));
      }
    },
    async unlock() {
      const c = ensureCtx();
      if (!c) return;
      if (c.state === "suspended") {
        await c.resume().catch(() => {
        });
      }
      await Promise.all(Array.from(rawUrls.entries()).map(([k, u]) => decodeTrack(k, u)));
    },
    playBgm(name, bopts) {
      const c = ensureCtx();
      const buf = buffers.get(name);
      if (!c || !bgmGain || !buf) return;
      if (bgmSource) {
        try {
          bgmSource.stop();
        } catch {
        }
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      src.loop = bopts?.loop ?? true;
      const g = c.createGain();
      const target = bopts?.volume ?? 0.7;
      g.gain.value = bopts?.fadeMs ? 1e-3 : target;
      src.connect(g);
      g.connect(bgmGain);
      src.start();
      if (bopts?.fadeMs) {
        g.gain.linearRampToValueAtTime(target, c.currentTime + bopts.fadeMs / 1e3);
      }
      bgmSource = src;
    },
    playSfx(name, sopts) {
      const c = ensureCtx();
      const buf = buffers.get(name);
      if (!c || !sfxGain || !buf || muted) return;
      const now = performance.now();
      if (now - (lastPlayed.get(name) ?? 0) < minGap) return;
      lastPlayed.set(name, now);
      const src = c.createBufferSource();
      src.buffer = buf;
      const jitter = sopts?.jitter ?? 0;
      const baseRate = sopts?.rate ?? 1;
      src.playbackRate.value = Math.max(0.5, baseRate + (Math.random() * 2 - 1) * jitter);
      const g = c.createGain();
      g.gain.value = sopts?.volume ?? 0.8;
      src.connect(g);
      g.connect(sfxGain);
      src.start();
    },
    toggleMute() {
      muted = !muted;
      try {
        localStorage.setItem(key, muted ? "1" : "0");
      } catch {
      }
      if (master) master.gain.value = muted ? 0 : 1;
      return muted;
    },
    isMuted() {
      return muted;
    }
  };
  return mgr;
}

// src/audio.ts
var AUDIO_TRACKS = {
  bgm: "assets/audio/bgm_bamboo_trial.mp3",
  rain: "assets/audio/rain_loop.wav",
  slash1: "assets/audio/sword_slash_1.wav",
  slash2: "assets/audio/sword_slash_2.wav",
  hit: "assets/audio/sword_hit.wav",
  parry: "assets/audio/parry_clang.wav",
  guard: "assets/audio/parry_guard.wav",
  dodge: "assets/audio/dodge_whoosh.wav",
  clawTelegraph: "assets/audio/lion_claw_telegraph.wav",
  delayTelegraph: "assets/audio/lion_delay_telegraph.wav",
  slamTelegraph: "assets/audio/lion_slam_telegraph.wav",
  slamImpact: "assets/audio/lion_slam_impact.wav",
  stagger: "assets/audio/lion_stagger.wav",
  hurt: "assets/audio/player_hurt.wav",
  victory: "assets/audio/victory_chime.wav",
  defeat: "assets/audio/defeat_gong.wav"
};
var GameAudio = class {
  constructor() {
    __publicField(this, "mgr");
    __publicField(this, "loaded", false);
    __publicField(this, "ambienceStarted", false);
    __publicField(this, "rainSource", null);
    __publicField(this, "rainBuffer", null);
    this.mgr = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.78,
      muteStorageKey: "bamboo_trial_muted",
      defaultSfxMinGapMs: 35
    });
  }
  /** Preload audio files in the background without blocking boot */
  async preload() {
    if (this.loaded) return;
    await this.mgr.load(AUDIO_TRACKS);
    this.loaded = true;
  }
  /** Call inside first user gesture (Start click / keypress) */
  async unlockAndStartAmbience() {
    await this.mgr.unlock();
    if (!this.loaded) {
      await this.preload();
    }
    if (!this.ambienceStarted) {
      this.ambienceStarted = true;
      this.mgr.playBgm("bgm", { loop: true, volume: 0.72, fadeMs: 600 });
      this.startRainLoop();
    }
  }
  /** Start a dedicated gentle looping rain layer on the BGM bus */
  async startRainLoop() {
    const ctx = this.mgr.context;
    const bus = this.mgr.bgmGain;
    if (!ctx || !bus || this.rainSource) return;
    try {
      if (!this.rainBuffer) {
        const res = await fetch(AUDIO_TRACKS.rain);
        const arr = await res.arrayBuffer();
        this.rainBuffer = await ctx.decodeAudioData(arr);
      }
      const src = ctx.createBufferSource();
      src.buffer = this.rainBuffer;
      src.loop = true;
      const gain = ctx.createGain();
      gain.gain.value = 0.42;
      src.connect(gain);
      gain.connect(bus);
      src.start();
      this.rainSource = src;
    } catch {
    }
  }
  toggleMute() {
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }
  isMuted() {
    return this.mgr.isMuted();
  }
  suspend() {
    void this.mgr.context?.suspend();
  }
  resume() {
    if (!this.mgr.isMuted()) {
      void this.mgr.context?.resume();
    }
  }
  playSlash(comboStep) {
    const key = comboStep % 2 === 0 ? "slash1" : "slash2";
    this.mgr.playSfx(key, { volume: 0.65, rate: 0.96 + comboStep * 0.05, jitter: 0.04 });
  }
  playSwordHit(staggered = false) {
    this.mgr.playSfx("hit", { volume: staggered ? 0.92 : 0.74, rate: staggered ? 1.12 : 1, jitter: 0.06 });
  }
  playParryClang() {
    this.mgr.playSfx("parry", { volume: 1, rate: 1, jitter: 0.04 });
  }
  playParryGuard() {
    this.mgr.playSfx("guard", { volume: 0.55, rate: 1, jitter: 0.05 });
  }
  playDodge() {
    this.mgr.playSfx("dodge", { volume: 0.62, rate: 1.02, jitter: 0.06 });
  }
  playClawTelegraph() {
    this.mgr.playSfx("clawTelegraph", { volume: 0.85, rate: 1 });
  }
  playDelayedClawTelegraph() {
    this.mgr.playSfx("delayTelegraph", { volume: 0.9, rate: 1 });
  }
  playSlamTelegraph() {
    this.mgr.playSfx("slamTelegraph", { volume: 0.88, rate: 1 });
  }
  playSlamImpact() {
    this.mgr.playSfx("slamImpact", { volume: 1, rate: 1 });
  }
  playStagger() {
    this.mgr.playSfx("stagger", { volume: 0.95, rate: 1 });
  }
  playPlayerHurt() {
    this.mgr.playSfx("hurt", { volume: 0.85, rate: 1 });
  }
  playVictory() {
    this.mgr.playSfx("victory", { volume: 0.9, rate: 1 });
  }
  playDefeat() {
    this.mgr.playSfx("defeat", { volume: 0.9, rate: 1 });
  }
};

// src/combat.ts
import * as THREE from "three";

// node_modules/eventemitter3/index.mjs
var import_index = __toESM(require_eventemitter3(), 1);
var eventemitter3_default = import_index.default;

// src/types.ts
var ARENA = {
  RADIUS: 13,
  PLAYABLE_RADIUS: 11.8,
  PLAYER_RADIUS: 0.45,
  BOSS_RADIUS: 1.72
};
var COMBAT = {
  PLAYER_MAX_HP: 100,
  PLAYER_SPEED: 6.4,
  DODGE_SPEED: 14.5,
  DODGE_DURATION: 0.36,
  DODGE_IFRAMES: 0.34,
  DODGE_COOLDOWN: 0.62,
  SLASH_DURATION: 0.34,
  SLASH_ACTIVE_START: 0.08,
  SLASH_ACTIVE_END: 0.22,
  SLASH_RANGE: 3.25,
  SLASH_DAMAGE: 18,
  SLASH_STAGGER_MULT: 1.75,
  PARRY_DURATION: 0.44,
  PARRY_ACTIVE_WINDOW: 0.32,
  PARRY_COOLDOWN: 0.5,
  BOSS_MAX_HP: 360,
  BOSS_PHASE2_RATIO: 0.5,
  BOSS_PARRIES_TO_STAGGER: 2,
  BOSS_STAGGER_DURATION: 4,
  CLAW_WINDUP: 0.62,
  DELAYED_CLAW_WINDUP: 1.24,
  // Longer hesitation mix-up at <= 50% HP
  CLAW_STRIKE_DURATION: 0.24,
  CLAW_RANGE: 4.35,
  CLAW_DAMAGE: 22,
  SLAM_WINDUP: 1.05,
  SLAM_IMPACT_DURATION: 0.3,
  SLAM_RADIUS: 5.4,
  SLAM_DAMAGE: 32
};

// src/combat.ts
function wrapAngle(a) {
  let r = (a + Math.PI) % (Math.PI * 2);
  if (r < 0) r += Math.PI * 2;
  return r - Math.PI;
}
function lerpAngle(current, target, t) {
  return current + wrapAngle(target - current) * t;
}
var CombatSimulation = class {
  constructor(playerRig, bossRig, vfx, audio) {
    this.playerRig = playerRig;
    this.bossRig = bossRig;
    this.vfx = vfx;
    this.audio = audio;
    __publicField(this, "events", new eventemitter3_default());
    // Match state
    __publicField(this, "screen", "title");
    __publicField(this, "outcome", "none");
    __publicField(this, "elapsed", 0);
    __publicField(this, "totalParries", 0);
    __publicField(this, "totalStaggers", 0);
    // Player state
    __publicField(this, "playerPos", new THREE.Vector3(0, 0, 3.6));
    __publicField(this, "playerYaw", Math.PI);
    // Facing -Z toward the lion
    __publicField(this, "playerHp", COMBAT.PLAYER_MAX_HP);
    __publicField(this, "playerAction", "idle");
    __publicField(this, "playerActionTimer", 0);
    __publicField(this, "playerActionDuration", 0.01);
    __publicField(this, "playerComboStep", 0);
    __publicField(this, "playerComboResetTimer", 0);
    __publicField(this, "playerSlashHitLanded", false);
    __publicField(this, "playerParryCooldown", 0);
    __publicField(this, "playerDodgeCooldown", 0);
    __publicField(this, "playerIframes", 0);
    __publicField(this, "playerDodgeDir", new THREE.Vector3(0, 0, -1));
    __publicField(this, "playerMoveSpeed", 0);
    // Boss state
    __publicField(this, "bossPos", new THREE.Vector3(0, 0, -1.6));
    __publicField(this, "bossYaw", 0);
    // Facing +Z toward the player
    __publicField(this, "bossHp", COMBAT.BOSS_MAX_HP);
    __publicField(this, "bossPhase2", false);
    __publicField(this, "bossState", "idle");
    __publicField(this, "bossStateTimer", 0);
    __publicField(this, "bossStateDuration", 1);
    __publicField(this, "bossUseRightPaw", true);
    __publicField(this, "bossAttackResolved", false);
    __publicField(this, "bossAttackIndex", 0);
    __publicField(this, "parryCount", 0);
    // 0..2 parries toward stagger
    __publicField(this, "bossMoveSpeed", 0);
    __publicField(this, "bossStrafeSign", 1);
    __publicField(this, "bossSlamCenter", new THREE.Vector3());
    // Reusable scratch vectors (avoid per-frame allocations)
    __publicField(this, "tmpVecA", new THREE.Vector3());
    __publicField(this, "tmpVecB", new THREE.Vector3());
    __publicField(this, "tmpPawPos", new THREE.Vector3());
    __publicField(this, "tmpSwordPos", new THREE.Vector3());
    this.syncRigTransforms();
  }
  /** Start a fresh duel from title or end screen */
  resetAndStart() {
    this.screen = "playing";
    this.outcome = "none";
    this.elapsed = 0;
    this.totalParries = 0;
    this.totalStaggers = 0;
    this.playerPos.set(0, 0, 3.6);
    this.playerYaw = Math.PI;
    this.playerHp = COMBAT.PLAYER_MAX_HP;
    this.playerAction = "idle";
    this.playerActionTimer = 0;
    this.playerComboStep = 0;
    this.playerComboResetTimer = 0;
    this.playerSlashHitLanded = false;
    this.playerParryCooldown = 0;
    this.playerDodgeCooldown = 0;
    this.playerIframes = 0;
    this.playerMoveSpeed = 0;
    this.bossPos.set(0, 0, -1.6);
    this.bossYaw = 0;
    this.bossHp = COMBAT.BOSS_MAX_HP;
    this.bossPhase2 = false;
    this.bossState = "prowl";
    this.bossStateTimer = 0;
    this.bossStateDuration = 1;
    this.bossUseRightPaw = true;
    this.bossAttackResolved = false;
    this.bossAttackIndex = 0;
    this.parryCount = 0;
    this.bossMoveSpeed = 0;
    this.vfx.setSlamTelegraph(false, this.bossPos, COMBAT.SLAM_RADIUS, 0);
    this.syncRigTransforms();
    this.emitHud();
  }
  /** Advance one fixed simulation step */
  step(dt, time, input, cameraYaw, camera) {
    const distToBoss = this.playerPos.distanceTo(this.bossPos);
    if (this.screen !== "playing") {
      this.playerRig.updatePose(
        dt,
        time,
        this.screen === "gameover" ? this.outcome === "victory" ? "victory" : "defeat" : "idle",
        0,
        0,
        0,
        false,
        distToBoss
      );
      this.bossRig.updatePose(
        dt,
        time,
        this.screen === "gameover" && this.outcome === "victory" ? "dead" : "idle",
        0,
        0,
        true,
        this.bossPhase2
      );
      this.vfx.setParryGlint(false, this.tmpPawPos, camera, false, 0);
      this.vfx.setSlamTelegraph(false, this.bossPos, COMBAT.SLAM_RADIUS, 0);
      this.syncRigTransforms();
      return;
    }
    this.elapsed += dt;
    this.updatePlayer(dt, input, cameraYaw);
    this.updateBoss(dt, time, camera);
    this.resolveBodySeparation();
    this.syncRigTransforms();
    const actionT = Math.min(1, this.playerActionTimer / Math.max(this.playerActionDuration, 1e-3));
    const parryActive = this.playerAction === "parry" && this.playerActionTimer <= COMBAT.PARRY_ACTIVE_WINDOW;
    this.playerRig.updatePose(
      dt,
      time,
      this.playerAction,
      actionT,
      this.playerComboStep,
      this.playerMoveSpeed,
      parryActive,
      this.playerPos.distanceTo(this.bossPos)
    );
    const bossT = Math.min(1, this.bossStateTimer / Math.max(this.bossStateDuration, 1e-3));
    this.bossRig.updatePose(
      dt,
      time,
      this.bossState,
      bossT,
      this.bossMoveSpeed,
      this.bossUseRightPaw,
      this.bossPhase2
    );
    this.emitHud();
  }
  updatePlayer(dt, input, cameraYaw) {
    if (this.playerParryCooldown > 0) this.playerParryCooldown = Math.max(0, this.playerParryCooldown - dt);
    if (this.playerDodgeCooldown > 0) this.playerDodgeCooldown = Math.max(0, this.playerDodgeCooldown - dt);
    if (this.playerIframes > 0) this.playerIframes = Math.max(0, this.playerIframes - dt);
    if (this.playerComboResetTimer > 0) {
      this.playerComboResetTimer -= dt;
      if (this.playerComboResetTimer <= 0) this.playerComboStep = 0;
    }
    const fwdX = -Math.sin(cameraYaw);
    const fwdZ = -Math.cos(cameraYaw);
    const rightX = Math.cos(cameraYaw);
    const rightZ = -Math.sin(cameraYaw);
    let wishX = rightX * input.moveX + fwdX * input.moveZ;
    let wishZ = rightZ * input.moveX + fwdZ * input.moveZ;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 1e-4) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }
    const canAct = this.playerAction === "idle" || this.playerAction === "move" || this.playerAction === "slash" && this.playerActionTimer > this.playerActionDuration * 0.68;
    if (input.dodgeQueued && this.playerDodgeCooldown <= 0 && this.playerAction !== "hurt") {
      this.playerAction = "dodge";
      this.playerActionTimer = 0;
      this.playerActionDuration = COMBAT.DODGE_DURATION;
      this.playerDodgeCooldown = COMBAT.DODGE_COOLDOWN;
      this.playerIframes = COMBAT.DODGE_IFRAMES;
      if (wishLen > 0.1) {
        this.playerDodgeDir.set(wishX, 0, wishZ).normalize();
      } else {
        this.playerDodgeDir.subVectors(this.playerPos, this.bossPos).setY(0).normalize();
        if (this.playerDodgeDir.lengthSq() < 0.01) this.playerDodgeDir.set(0, 0, 1);
      }
      this.playerYaw = Math.atan2(this.playerDodgeDir.x, this.playerDodgeDir.z);
      this.audio.playDodge();
    } else if (input.parryQueued && this.playerParryCooldown <= 0 && this.playerAction !== "dodge" && this.playerAction !== "hurt") {
      this.playerAction = "parry";
      this.playerActionTimer = 0;
      this.playerActionDuration = COMBAT.PARRY_DURATION;
      this.playerParryCooldown = COMBAT.PARRY_COOLDOWN;
      this.playerYaw = Math.atan2(
        this.bossPos.x - this.playerPos.x,
        this.bossPos.z - this.playerPos.z
      );
      this.audio.playParryGuard();
    } else if (input.slashQueued && canAct) {
      this.playerAction = "slash";
      this.playerActionTimer = 0;
      this.playerActionDuration = COMBAT.SLASH_DURATION;
      this.playerSlashHitLanded = false;
      this.playerComboResetTimer = 0.85;
      const distToBoss = this.playerPos.distanceTo(this.bossPos);
      if (distToBoss < 6.8) {
        this.playerYaw = Math.atan2(
          this.bossPos.x - this.playerPos.x,
          this.bossPos.z - this.playerPos.z
        );
      } else if (wishLen > 0.1) {
        this.playerYaw = Math.atan2(wishX, wishZ);
      }
      this.audio.playSlash(this.playerComboStep);
      this.events.emit("slashArc", {
        pos: this.playerPos.clone(),
        yaw: this.playerYaw,
        comboStep: this.playerComboStep
      });
      this.playerComboStep = (this.playerComboStep + 1) % 3;
    }
    this.playerActionTimer += dt;
    this.playerMoveSpeed = 0;
    if (this.playerAction === "dodge") {
      const t = this.playerActionTimer / this.playerActionDuration;
      const speed = COMBAT.DODGE_SPEED * (1.15 - t * 0.65);
      this.playerPos.addScaledVector(this.playerDodgeDir, speed * dt);
      this.playerMoveSpeed = speed;
      if (this.playerActionTimer >= this.playerActionDuration) {
        this.playerAction = "idle";
      }
    } else if (this.playerAction === "slash") {
      if (this.playerActionTimer < 0.14) {
        const lunge = 3.2 * dt;
        this.playerPos.x += Math.sin(this.playerYaw) * lunge;
        this.playerPos.z += Math.cos(this.playerYaw) * lunge;
      }
      if (!this.playerSlashHitLanded && this.playerActionTimer >= COMBAT.SLASH_ACTIVE_START && this.playerActionTimer <= COMBAT.SLASH_ACTIVE_END) {
        this.checkPlayerSlashHit();
      }
      if (this.playerActionTimer >= this.playerActionDuration) {
        this.playerAction = "idle";
      }
    } else if (this.playerAction === "parry") {
      const targetYaw = Math.atan2(
        this.bossPos.x - this.playerPos.x,
        this.bossPos.z - this.playerPos.z
      );
      this.playerYaw = lerpAngle(this.playerYaw, targetYaw, Math.min(1, dt * 10));
      if (this.playerActionTimer >= this.playerActionDuration) {
        this.playerAction = "idle";
      }
    } else if (this.playerAction === "hurt") {
      if (this.playerActionTimer >= this.playerActionDuration) {
        this.playerAction = "idle";
      }
    } else {
      if (wishLen > 0.08) {
        this.playerAction = "move";
        this.playerPos.x += wishX * COMBAT.PLAYER_SPEED * dt;
        this.playerPos.z += wishZ * COMBAT.PLAYER_SPEED * dt;
        this.playerMoveSpeed = COMBAT.PLAYER_SPEED;
        const targetYaw = Math.atan2(wishX, wishZ);
        this.playerYaw = lerpAngle(this.playerYaw, targetYaw, Math.min(1, dt * 14));
      } else {
        this.playerAction = "idle";
        const targetYaw = Math.atan2(
          this.bossPos.x - this.playerPos.x,
          this.bossPos.z - this.playerPos.z
        );
        this.playerYaw = lerpAngle(this.playerYaw, targetYaw, Math.min(1, dt * 7.5));
      }
    }
    this.clampToArena(this.playerPos, ARENA.PLAYABLE_RADIUS);
  }
  /** Check if player's jian slash hits the guardian lion */
  checkPlayerSlashHit() {
    const dx = this.bossPos.x - this.playerPos.x;
    const dz = this.bossPos.z - this.playerPos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > COMBAT.SLASH_RANGE + ARENA.BOSS_RADIUS * 0.65) return;
    const dirToBoss = Math.atan2(dx, dz);
    if (Math.abs(wrapAngle(dirToBoss - this.playerYaw)) > 1.25) return;
    this.playerSlashHitLanded = true;
    const isStaggered = this.bossState === "staggered";
    const dmg = Math.round(COMBAT.SLASH_DAMAGE * (isStaggered ? COMBAT.SLASH_STAGGER_MULT : 1));
    this.bossHp = Math.max(0, this.bossHp - dmg);
    this.bossRig.triggerHitFlash();
    this.audio.playSwordHit(isStaggered);
    this.playerRig.getSwordTipWorld(this.tmpSwordPos);
    this.tmpVecA.lerpVectors(this.tmpSwordPos, this.bossPos, 0.35);
    this.tmpVecA.y = 1.25;
    this.events.emit("sparks", {
      pos: this.tmpVecA.clone(),
      kind: "slash",
      count: isStaggered ? 28 : 18
    });
    this.events.emit("hitStop", {
      durationMs: isStaggered ? 70 : 50,
      shake: isStaggered ? 0.24 : 0.14,
      fovKick: isStaggered ? 2.5 : 1.2
    });
    if (!this.bossPhase2 && this.bossHp > 0 && this.bossHp <= COMBAT.BOSS_MAX_HP * COMBAT.BOSS_PHASE2_RATIO) {
      this.bossPhase2 = true;
      this.audio.playDelayedClawTelegraph();
      this.events.emit("callout", {
        text: "\u72C2\u6012",
        danger: false,
        duration: 1.15,
        worldPos: this.bossPos.clone().setY(2.6)
      });
    }
    if (this.bossHp <= 0) {
      this.bossState = "dead";
      this.screen = "gameover";
      this.outcome = "victory";
      this.audio.playVictory();
      this.vfx.setSlamTelegraph(false, this.bossPos, COMBAT.SLAM_RADIUS, 0);
      this.events.emit("gameOver", {
        outcome: "victory",
        elapsed: this.elapsed,
        parries: this.totalParries,
        staggers: this.totalStaggers
      });
    }
  }
  updateBoss(dt, time, camera) {
    this.bossStateTimer += dt;
    this.bossMoveSpeed = 0;
    const toPlayerX = this.playerPos.x - this.bossPos.x;
    const toPlayerZ = this.playerPos.z - this.bossPos.z;
    const dist = Math.hypot(toPlayerX, toPlayerZ);
    const angleToPlayer = Math.atan2(toPlayerX, toPlayerZ);
    let showGlint = false;
    let glintDelayed = false;
    let glintPulse = 0;
    let showSlamRing = false;
    let slamProgress = 0;
    if (this.bossState === "prowl") {
      this.bossYaw = lerpAngle(this.bossYaw, angleToPlayer, Math.min(1, dt * 5.2));
      const desiredDist = 3.5;
      const moveSpeed = this.bossPhase2 ? 4.4 : 3.7;
      if (dist > desiredDist + 0.35) {
        this.bossPos.x += toPlayerX / Math.max(dist, 0.01) * moveSpeed * dt;
        this.bossPos.z += toPlayerZ / Math.max(dist, 0.01) * moveSpeed * dt;
        this.bossMoveSpeed = moveSpeed;
      } else {
        const perpX = -toPlayerZ / Math.max(dist, 0.01);
        const perpZ = toPlayerX / Math.max(dist, 0.01);
        this.bossPos.x += perpX * this.bossStrafeSign * 1.9 * dt;
        this.bossPos.z += perpZ * this.bossStrafeSign * 1.9 * dt;
        this.bossMoveSpeed = 1.9;
      }
      if (this.bossStateTimer >= this.bossStateDuration && dist < 6.4) {
        this.chooseNextBossAttack(dist);
      } else if (this.bossStateTimer >= this.bossStateDuration + 1.4) {
        this.chooseNextBossAttack(dist);
      }
    } else if (this.bossState === "claw_windup" || this.bossState === "delayed_claw_windup") {
      const isDelayed = this.bossState === "delayed_claw_windup";
      const progress = Math.min(1, this.bossStateTimer / this.bossStateDuration);
      if (progress < 0.72) {
        this.bossYaw = lerpAngle(this.bossYaw, angleToPlayer, Math.min(1, dt * 6));
      }
      if (dist > 3.6 && progress < 0.65) {
        const creep = 2.6 * dt;
        this.bossPos.x += Math.sin(this.bossYaw) * creep;
        this.bossPos.z += Math.cos(this.bossYaw) * creep;
      }
      showGlint = true;
      glintDelayed = isDelayed;
      if (isDelayed) {
        const earlyPulse = Math.exp(-Math.pow((progress - 0.28) / 0.1, 2)) * 0.6;
        const latePulse = Math.exp(-Math.pow((progress - 0.86) / 0.11, 2)) * 1.15;
        glintPulse = Math.max(earlyPulse, latePulse);
      } else {
        glintPulse = Math.exp(-Math.pow((progress - 0.78) / 0.16, 2)) * 1.1;
      }
      if (this.bossStateTimer >= this.bossStateDuration) {
        this.bossState = "claw_strike";
        this.bossStateTimer = 0;
        this.bossStateDuration = COMBAT.CLAW_STRIKE_DURATION;
        this.bossAttackResolved = false;
      }
    } else if (this.bossState === "claw_strike") {
      if (this.bossStateTimer < 0.12) {
        const lunge = 5.4 * dt;
        this.bossPos.x += Math.sin(this.bossYaw) * lunge;
        this.bossPos.z += Math.cos(this.bossYaw) * lunge;
      }
      if (!this.bossAttackResolved && this.bossStateTimer >= 0.04 && this.bossStateTimer <= 0.17) {
        this.resolveBossClawStrike();
      }
      if (this.bossStateTimer >= this.bossStateDuration) {
        this.bossState = "recover";
        this.bossStateTimer = 0;
        this.bossStateDuration = this.bossPhase2 ? 0.68 : 0.85;
      }
    } else if (this.bossState === "slam_windup") {
      const progress = Math.min(1, this.bossStateTimer / this.bossStateDuration);
      if (progress < 0.5) {
        this.bossYaw = lerpAngle(this.bossYaw, angleToPlayer, Math.min(1, dt * 4));
        this.bossSlamCenter.set(
          this.bossPos.x + Math.sin(this.bossYaw) * 1.1,
          0,
          this.bossPos.z + Math.cos(this.bossYaw) * 1.1
        );
      }
      showSlamRing = true;
      slamProgress = progress;
      if (this.bossStateTimer >= this.bossStateDuration) {
        this.bossState = "slam_impact";
        this.bossStateTimer = 0;
        this.bossStateDuration = COMBAT.SLAM_IMPACT_DURATION;
        this.bossAttackResolved = false;
        this.audio.playSlamImpact();
        this.vfx.triggerShockwave(this.bossSlamCenter);
        this.events.emit("sparks", {
          pos: this.bossSlamCenter.clone().setY(0.25),
          kind: "slam",
          count: 26
        });
        this.events.emit("hitStop", { durationMs: 65, shake: 0.4, fovKick: 2.6 });
      }
    } else if (this.bossState === "slam_impact") {
      if (!this.bossAttackResolved && this.bossStateTimer <= 0.14) {
        this.resolveBossSlamImpact();
      }
      if (this.bossStateTimer >= this.bossStateDuration) {
        this.bossState = "recover";
        this.bossStateTimer = 0;
        this.bossStateDuration = 1.05;
      }
    } else if (this.bossState === "recover") {
      if (this.bossStateTimer >= this.bossStateDuration) {
        this.bossState = "prowl";
        this.bossStateTimer = 0;
        this.bossStateDuration = this.bossPhase2 ? 0.72 : 1.05;
        this.bossStrafeSign *= -1;
      }
    } else if (this.bossState === "staggered") {
      if (this.bossStateTimer >= this.bossStateDuration) {
        this.parryCount = 0;
        this.bossState = "prowl";
        this.bossStateTimer = 0;
        this.bossStateDuration = 0.8;
      }
    }
    this.clampToArena(this.bossPos, ARENA.PLAYABLE_RADIUS - 0.7);
    this.bossRig.getAttackPawWorld(this.bossUseRightPaw, this.tmpPawPos);
    this.vfx.setParryGlint(showGlint, this.tmpPawPos, camera, glintDelayed, glintPulse);
    this.vfx.setSlamTelegraph(showSlamRing, this.bossSlamCenter, COMBAT.SLAM_RADIUS, slamProgress);
    void time;
  }
  /** Pick next boss move: readable rhythm of parryable claws, dodgeable slam, and Phase II delayed claw */
  chooseNextBossAttack(dist) {
    this.bossAttackIndex++;
    this.bossUseRightPaw = !this.bossUseRightPaw;
    const wantSlam = this.bossAttackIndex % 3 === 0 || dist < 2.6 && this.bossAttackIndex % 2 === 0;
    if (wantSlam) {
      this.bossState = "slam_windup";
      this.bossStateTimer = 0;
      this.bossStateDuration = COMBAT.SLAM_WINDUP;
      this.bossSlamCenter.set(
        this.bossPos.x + Math.sin(this.bossYaw) * 1.1,
        0,
        this.bossPos.z + Math.cos(this.bossYaw) * 1.1
      );
      this.audio.playSlamTelegraph();
      this.events.emit("callout", {
        text: "\u95EA\u907F",
        danger: true,
        duration: 0.75,
        worldPos: this.bossPos.clone().setY(2.5)
      });
    } else if (this.bossPhase2 && this.bossAttackIndex % 2 === 1) {
      this.bossState = "delayed_claw_windup";
      this.bossStateTimer = 0;
      this.bossStateDuration = COMBAT.DELAYED_CLAW_WINDUP;
      this.audio.playDelayedClawTelegraph();
      this.events.emit("callout", {
        text: "\u84C4\u529B\u722A",
        duration: 0.8,
        worldPos: this.bossPos.clone().setY(2.4)
      });
    } else {
      this.bossState = "claw_windup";
      this.bossStateTimer = 0;
      this.bossStateDuration = COMBAT.CLAW_WINDUP;
      this.audio.playClawTelegraph();
    }
  }
  /** Resolve boss parryable claw strike against player's parry window / i-frames */
  resolveBossClawStrike() {
    const dx = this.playerPos.x - this.bossPos.x;
    const dz = this.playerPos.z - this.bossPos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > COMBAT.CLAW_RANGE) return;
    const dirToPlayer = Math.atan2(dx, dz);
    if (Math.abs(wrapAngle(dirToPlayer - this.bossYaw)) > 1.35) return;
    this.bossAttackResolved = true;
    const parryActive = this.playerAction === "parry" && this.playerActionTimer <= COMBAT.PARRY_ACTIVE_WINDOW;
    if (parryActive) {
      this.totalParries++;
      this.parryCount++;
      this.audio.playParryClang();
      this.bossRig.getAttackPawWorld(this.bossUseRightPaw, this.tmpPawPos);
      this.tmpVecB.lerpVectors(this.playerPos, this.tmpPawPos, 0.52);
      this.tmpVecB.y = 1.28;
      this.events.emit("parrySpark", { pos: this.tmpVecB.clone() });
      this.events.emit("sparks", { pos: this.tmpVecB.clone(), kind: "parry", count: 24 });
      this.playerParryCooldown = 0.22;
      if (this.parryCount >= COMBAT.BOSS_PARRIES_TO_STAGGER) {
        this.totalStaggers++;
        this.bossState = "staggered";
        this.bossStateTimer = 0;
        this.bossStateDuration = COMBAT.BOSS_STAGGER_DURATION;
        this.audio.playStagger();
        this.events.emit("hitStop", { durationMs: 115, shake: 0.4, fovKick: 3.2 });
        this.events.emit("callout", {
          text: "\u7834\u9632",
          duration: 1.15,
          worldPos: this.bossPos.clone().setY(2.2)
        });
      } else {
        this.bossState = "recover";
        this.bossStateTimer = 0;
        this.bossStateDuration = 0.55;
        this.events.emit("hitStop", { durationMs: 90, shake: 0.26, fovKick: 2.2 });
        this.events.emit("callout", {
          text: `\u5F39\u53CD ${this.parryCount}/${COMBAT.BOSS_PARRIES_TO_STAGGER}`,
          duration: 0.85,
          worldPos: this.tmpVecB.clone().setY(1.75)
        });
      }
      return;
    }
    if (this.playerIframes > 0) {
      this.events.emit("callout", {
        text: "\u8EAB\u6CD5\u95EA\u907F",
        duration: 0.6,
        worldPos: this.playerPos.clone().setY(1.85)
      });
      return;
    }
    this.damagePlayer(COMBAT.CLAW_DAMAGE);
  }
  /** Resolve dodgeable ground slam AOE (unparryable) */
  resolveBossSlamImpact() {
    const dist = Math.hypot(
      this.playerPos.x - this.bossSlamCenter.x,
      this.playerPos.z - this.bossSlamCenter.z
    );
    if (dist > COMBAT.SLAM_RADIUS) return;
    this.bossAttackResolved = true;
    if (this.playerIframes > 0) {
      this.events.emit("callout", {
        text: "\u8EAB\u6CD5\u95EA\u907F",
        duration: 0.65,
        worldPos: this.playerPos.clone().setY(1.85)
      });
      return;
    }
    if (this.playerAction === "parry") {
      this.events.emit("callout", {
        text: "\u4E0D\u53EF\u5F39\u53CD",
        danger: true,
        duration: 0.9,
        worldPos: this.playerPos.clone().setY(1.95)
      });
    }
    this.damagePlayer(COMBAT.SLAM_DAMAGE);
  }
  damagePlayer(amount) {
    this.playerHp = Math.max(0, this.playerHp - amount);
    this.playerAction = "hurt";
    this.playerActionTimer = 0;
    this.playerActionDuration = 0.32;
    this.playerIframes = 0.45;
    this.audio.playPlayerHurt();
    this.tmpVecA.subVectors(this.playerPos, this.bossPos).setY(0).normalize();
    this.playerPos.addScaledVector(this.tmpVecA, 1.05);
    this.clampToArena(this.playerPos, ARENA.PLAYABLE_RADIUS);
    this.events.emit("sparks", {
      pos: this.playerPos.clone().setY(1.1),
      kind: "hurt",
      count: 10
    });
    this.events.emit("hitStop", { durationMs: 70, shake: 0.3, fovKick: -1.6 });
    if (this.playerHp <= 0) {
      this.screen = "gameover";
      this.outcome = "defeat";
      this.audio.playDefeat();
      this.events.emit("gameOver", {
        outcome: "defeat",
        elapsed: this.elapsed,
        parries: this.totalParries,
        staggers: this.totalStaggers
      });
    }
  }
  /** Keep player and lion from clipping through each other */
  resolveBodySeparation() {
    const dx = this.playerPos.x - this.bossPos.x;
    const dz = this.playerPos.z - this.bossPos.z;
    const dist = Math.hypot(dx, dz);
    const minDist = ARENA.PLAYER_RADIUS + ARENA.BOSS_RADIUS;
    if (dist < minDist && dist > 1e-4) {
      const push = minDist - dist;
      const nx = dx / dist;
      const nz = dz / dist;
      this.playerPos.x += nx * push * 0.85;
      this.playerPos.z += nz * push * 0.85;
      this.bossPos.x -= nx * push * 0.15;
      this.bossPos.z -= nz * push * 0.15;
    }
  }
  clampToArena(pos, maxRadius) {
    const r = Math.hypot(pos.x, pos.z);
    if (r > maxRadius) {
      const s = maxRadius / r;
      pos.x *= s;
      pos.z *= s;
    }
  }
  syncRigTransforms() {
    this.playerRig.root.position.copy(this.playerPos);
    this.playerRig.root.rotation.y = this.playerYaw;
    this.bossRig.root.position.copy(this.bossPos);
    this.bossRig.root.rotation.y = this.bossYaw;
    this.vfx.playerShadow.position.set(this.playerPos.x, 0.022, this.playerPos.z);
    this.vfx.bossShadow.position.set(this.bossPos.x, 0.022, this.bossPos.z);
    this.vfx.bossShadow.rotation.y = this.bossYaw;
  }
  getHudSnapshot() {
    return {
      screen: this.screen,
      outcome: this.outcome,
      playerHp: this.playerHp,
      playerMaxHp: COMBAT.PLAYER_MAX_HP,
      bossHp: this.bossHp,
      bossMaxHp: COMBAT.BOSS_MAX_HP,
      bossPhase2: this.bossPhase2,
      bossState: this.bossState,
      parryCount: this.parryCount,
      staggerRemaining: this.bossState === "staggered" ? Math.max(0, this.bossStateDuration - this.bossStateTimer) : 0,
      parryReady: this.playerParryCooldown <= 0,
      dodgeReady: this.playerDodgeCooldown <= 0,
      elapsed: this.elapsed,
      totalParries: this.totalParries,
      totalStaggers: this.totalStaggers
    };
  }
  emitHud() {
    this.events.emit("hudUpdate", this.getHudSnapshot());
  }
  /** Debug triggers exposed on window.game for deterministic playtesting */
  debugTrigger(cmd) {
    if (this.screen !== "playing") this.resetAndStart();
    if (cmd === "phase2") {
      this.bossHp = Math.floor(COMBAT.BOSS_MAX_HP * 0.48);
      this.bossPhase2 = true;
      this.events.emit("callout", {
        text: "\u72C2\u6012",
        duration: 1.15,
        worldPos: this.bossPos.clone().setY(2.6)
      });
    } else if (cmd === "stagger") {
      this.parryCount = COMBAT.BOSS_PARRIES_TO_STAGGER;
      this.bossState = "staggered";
      this.bossStateTimer = 0;
      this.bossStateDuration = COMBAT.BOSS_STAGGER_DURATION;
      this.events.emit("callout", {
        text: "\u7834\u9632",
        duration: 1.15,
        worldPos: this.bossPos.clone().setY(2.2)
      });
    } else if (cmd === "claw") {
      this.bossState = "claw_windup";
      this.bossStateTimer = 0;
      this.bossStateDuration = COMBAT.CLAW_WINDUP;
    } else if (cmd === "delayed_claw") {
      this.bossPhase2 = true;
      this.bossState = "delayed_claw_windup";
      this.bossStateTimer = 0;
      this.bossStateDuration = COMBAT.DELAYED_CLAW_WINDUP;
    } else if (cmd === "slam") {
      this.bossState = "slam_windup";
      this.bossStateTimer = 0;
      this.bossStateDuration = COMBAT.SLAM_WINDUP;
      this.bossSlamCenter.copy(this.bossPos);
    } else if (cmd === "win") {
      this.bossHp = 0;
      this.bossState = "dead";
      this.screen = "gameover";
      this.outcome = "victory";
      this.events.emit("gameOver", {
        outcome: "victory",
        elapsed: this.elapsed,
        parries: this.totalParries,
        staggers: this.totalStaggers
      });
    }
    this.emitHud();
  }
};

// src/entities.ts
import * as THREE2 from "three";
function damp(current, target, lambda, dt) {
  return THREE2.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}
var _euler = new THREE2.Euler(0, 0, 0, "YXZ");
var _qDelta = new THREE2.Quaternion();
var _qLocalDelta = new THREE2.Quaternion();
function captureBone(model, name) {
  const bone = model.getObjectByName(name);
  if (!bone) return null;
  const restWorldQuat = new THREE2.Quaternion();
  bone.getWorldQuaternion(restWorldQuat);
  return {
    bone,
    restLocalQuat: bone.quaternion.clone(),
    restLocalPos: bone.position.clone(),
    restWorldQuat,
    restWorldQuatInv: restWorldQuat.clone().invert(),
    curX: 0,
    curY: 0,
    curZ: 0
  };
}
function applyBoneEuler(rb, tx, ty, tz, lambda, dt) {
  if (!rb) return;
  rb.curX = damp(rb.curX, tx, lambda, dt);
  rb.curY = damp(rb.curY, ty, lambda, dt);
  rb.curZ = damp(rb.curZ, tz, lambda, dt);
  _euler.set(rb.curX, rb.curY, rb.curZ, "YXZ");
  _qDelta.setFromEuler(_euler);
  _qLocalDelta.copy(rb.restWorldQuatInv).multiply(_qDelta).multiply(rb.restWorldQuat);
  rb.bone.quaternion.copy(rb.restLocalQuat).multiply(_qLocalDelta);
}
var SwordswomanRig = class {
  constructor() {
    __publicField(this, "root", new THREE2.Group());
    __publicField(this, "model", null);
    __publicField(this, "bones", {});
    __publicField(this, "swordAnchor", null);
    __publicField(this, "swordTip", null);
    __publicField(this, "bladeMats", []);
    __publicField(this, "bodyOffsetY", 0);
    __publicField(this, "walkCycle", 0);
  }
  async load(loader, scene) {
    const [gltf, swordGltf] = await Promise.all([
      loader.loadAsync("assets/models/swordswoman.glb"),
      loader.loadAsync("assets/models/jian_sword.glb")
    ]);
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const box = new THREE2.Box3().setFromObject(model);
    const size = new THREE2.Vector3();
    box.getSize(size);
    const scale = 1.72 / Math.max(size.y, 1e-4);
    model.scale.setScalar(scale);
    model.updateMatrixWorld(true);
    const scaledBox = new THREE2.Box3().setFromObject(model);
    model.position.y -= scaledBox.min.y;
    model.updateMatrixWorld(true);
    model.traverse((obj) => {
      if (obj instanceof THREE2.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
        const m = obj.material;
        if (m instanceof THREE2.MeshStandardMaterial) {
          m.roughness = THREE2.MathUtils.clamp(m.roughness * 0.88, 0.25, 0.86);
          m.envMapIntensity = 0.72;
          m.needsUpdate = true;
        }
      }
    });
    for (const bn of [
      "Hips",
      "Spine",
      "Chest",
      "Neck",
      "Head",
      "RightArm",
      "RightForeArm",
      "RightHand",
      "LeftArm",
      "LeftForeArm",
      "LeftHand",
      "RightLeg",
      "RightCalf",
      "RightFoot",
      "LeftLeg",
      "LeftCalf",
      "LeftFoot"
    ]) {
      this.bones[bn] = captureBone(model, bn);
    }
    const rightHand = model.getObjectByName("RightHand");
    const sword = swordGltf.scene;
    const swBox = new THREE2.Box3().setFromObject(sword);
    const swSize = new THREE2.Vector3();
    swBox.getSize(swSize);
    const swordScale = 1.02 / Math.max(swSize.y, 1e-4);
    sword.scale.setScalar(swordScale);
    sword.traverse((obj) => {
      if (obj instanceof THREE2.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        const m = obj.material;
        if (m instanceof THREE2.MeshStandardMaterial) {
          if (obj.name.toLowerCase().includes("blade") || m.name.toLowerCase().includes("steel")) {
            m.metalness = 0.94;
            m.roughness = 0.18;
            m.emissive = new THREE2.Color("#a4d8e8");
            m.emissiveIntensity = 0.04;
            this.bladeMats.push(m);
          }
          m.envMapIntensity = 1.05;
        }
      }
    });
    const gripMount = new THREE2.Group();
    gripMount.name = "JianGripMount";
    const rh = this.bones.RightHand;
    if (rh && rightHand) {
      gripMount.quaternion.copy(rh.restWorldQuatInv);
      gripMount.position.set(0, 0.04, 0);
      sword.rotation.set(Math.PI * 0.34, -0.18, 0.08);
      sword.position.set(0, -0.02, 0.02);
      gripMount.add(sword);
      rightHand.add(gripMount);
    } else {
      sword.rotation.set(Math.PI * 0.44, 0, 0);
      sword.position.set(-0.28, 1.02, 0.25);
      model.add(sword);
    }
    const tip = new THREE2.Object3D();
    tip.position.set(0, swBox.max.y, 0);
    sword.add(tip);
    this.swordAnchor = sword;
    this.swordTip = tip;
    this.model = model;
    this.root.add(model);
    scene.add(this.root);
  }
  /** World position of the jian blade tip for contact sparks */
  getSwordTipWorld(out) {
    if (this.swordTip) {
      this.swordTip.getWorldPosition(out);
      return out;
    }
    if (this.swordAnchor) {
      this.swordAnchor.getWorldPosition(out);
      return out.add(new THREE2.Vector3(0, 0.1, 0.7));
    }
    return out.copy(this.root.position).add(new THREE2.Vector3(0, 1.1, 0));
  }
  /** Animate full skeletal rig in character space (+Z forward, +Y up, -X right, +X left) */
  updatePose(dt, time, action, actionT, comboStep, moveSpeed, parryActive, distToBoss = 4.2) {
    if (moveSpeed > 0.25 && action === "move") {
      this.walkCycle += dt * (8.2 + moveSpeed * 0.65);
    }
    const closeGuard = distToBoss < 8.5;
    let bodyY = 0;
    let spineX = 0.06, spineY = 0, spineZ = 0;
    let chestX = 0.04, chestY = 0;
    let headX = -0.05, headY = 0;
    let rArmX = -0.35, rArmY = 0, rArmZ = -0.22;
    let rForeX = -0.25, rForeY = 0, rForeZ = 0;
    let rHandX = 0, rHandY = 0, rHandZ = 0;
    let lArmX = -0.1, lArmY = 0, lArmZ = 0.18;
    let lForeX = -0.3;
    let rLegX = 0, rCalfX = 0;
    let lLegX = 0, lCalfX = 0;
    if (action === "idle") {
      const breath = Math.sin(time * 2.4);
      if (closeGuard) {
        bodyY = -0.12 + breath * 0.01;
        spineX = 0.24 + breath * 0.015;
        spineY = -0.22;
        chestX = 0.1;
        chestY = -0.16;
        headX = -0.26;
        headY = 0.34;
        lLegX = -0.5;
        lCalfX = 0.46;
        rLegX = 0.4;
        rCalfX = 0.14;
        rArmX = -1.28 + breath * 0.03;
        rArmY = 0.14;
        rArmZ = -0.1;
        rForeX = -0.16;
        rHandX = 0.12;
        lArmX = 0.26;
        lArmY = -0.16;
        lArmZ = 0.38;
        lForeX = -0.42;
      } else {
        bodyY = -0.04 + breath * 0.01;
        spineX = 0.08;
        rArmX = -0.48 + breath * 0.03;
        rArmZ = -0.26;
        rForeX = -0.32;
        lArmX = 0.12;
        lArmZ = 0.24;
      }
    } else if (action === "move") {
      const s = Math.sin(this.walkCycle);
      bodyY = -0.05 + Math.abs(s) * 0.035;
      spineX = 0.22;
      spineY = s * 0.14;
      chestY = s * 0.08;
      headX = -0.16;
      lLegX = -s * 0.62;
      lCalfX = Math.max(0.05, s * 0.58 + 0.18);
      rLegX = s * 0.62;
      rCalfX = Math.max(0.05, -s * 0.58 + 0.18);
      lArmX = s * 0.45 + 0.15;
      lArmZ = 0.32;
      rArmX = -0.58 + s * 0.22;
      rArmZ = -0.28;
      rForeX = -0.28;
    } else if (action === "slash") {
      const swing = Math.sin(Math.min(actionT, 1) * Math.PI);
      const dir = comboStep === 1 ? -1 : 1;
      bodyY = -0.15;
      spineX = 0.3;
      spineY = dir * (-0.48 + actionT * 1.15);
      chestY = dir * (-0.32 + actionT * 0.85);
      headX = -0.24;
      rArmX = -1.25 + swing * 0.4;
      rArmY = dir * (0.92 - actionT * 1.85);
      rArmZ = -0.35 * dir;
      rForeX = -0.18;
      rHandX = 0.22;
      lArmX = 0.42;
      lArmZ = 0.52;
      lLegX = -0.52;
      lCalfX = 0.58;
      rLegX = 0.42;
      rCalfX = 0.2;
    } else if (action === "parry") {
      bodyY = -0.14;
      spineX = 0.16;
      spineY = -0.28;
      chestY = -0.18;
      headX = -0.18;
      headY = 0.32;
      rArmX = -1.32;
      rArmY = 0.58;
      rArmZ = 0.28;
      rForeX = -0.52;
      rHandX = -0.22;
      rHandZ = -0.45;
      lArmX = -0.95;
      lArmZ = -0.18;
      lForeX = -0.55;
      lLegX = -0.46;
      lCalfX = 0.48;
      rLegX = 0.34;
      rCalfX = 0.18;
    } else if (action === "dodge") {
      bodyY = -0.14;
      spineX = 0.44;
      chestX = 0.18;
      headX = -0.34;
      rArmX = 0.58;
      rArmZ = -0.42;
      lArmX = 0.62;
      lArmZ = 0.42;
      lLegX = -0.58;
      lCalfX = 0.58;
      rLegX = 0.46;
      rCalfX = 0.18;
    } else if (action === "hurt") {
      bodyY = -0.12;
      spineX = -0.34;
      chestX = -0.16;
      headX = 0.16;
      rArmX = -0.42;
      rArmZ = -0.52;
      lArmX = -0.38;
      lArmZ = 0.52;
      lLegX = -0.28;
      rLegX = 0.18;
    } else if (action === "victory") {
      bodyY = 0;
      spineX = -0.06;
      rArmX = -1.65;
      rArmZ = -0.15;
      rForeX = -0.1;
      lArmX = -0.32;
      lArmZ = 0.36;
    } else if (action === "defeat") {
      bodyY = -0.52;
      spineX = 0.65;
      headX = 0.25;
      lLegX = -1.15;
      lCalfX = 1.45;
      rLegX = -1.15;
      rCalfX = 1.45;
      rArmX = 0.25;
      lArmX = 0.25;
    }
    const rate = action === "slash" || action === "parry" ? 24 : 13;
    this.bodyOffsetY = damp(this.bodyOffsetY, bodyY, rate, dt);
    if (this.bones.Hips) {
      this.bones.Hips.bone.position.y = this.bones.Hips.restLocalPos.y + this.bodyOffsetY;
    }
    applyBoneEuler(this.bones.Spine, spineX, spineY, spineZ, rate, dt);
    applyBoneEuler(this.bones.Chest, chestX, chestY, 0, rate, dt);
    applyBoneEuler(this.bones.Head, headX, headY, 0, rate, dt);
    applyBoneEuler(this.bones.RightArm, rArmX, rArmY, rArmZ, rate, dt);
    applyBoneEuler(this.bones.RightForeArm, rForeX, rForeY, rForeZ, rate, dt);
    applyBoneEuler(this.bones.RightHand, rHandX, rHandY, rHandZ, rate, dt);
    applyBoneEuler(this.bones.LeftArm, lArmX, lArmY, lArmZ, rate, dt);
    applyBoneEuler(this.bones.LeftForeArm, lForeX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.RightLeg, rLegX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.RightCalf, rCalfX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.LeftLeg, lLegX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.LeftCalf, lCalfX, 0, 0, rate, dt);
    const targetGlow = parryActive ? 0.65 : action === "slash" ? 0.26 : 0.04;
    for (const bm of this.bladeMats) {
      bm.emissiveIntensity = damp(bm.emissiveIntensity, targetGlow, 18, dt);
      bm.emissive.set(parryActive ? "#d4f1ff" : "#96d8cc");
    }
  }
};
var GuardianLionRig = class {
  constructor() {
    __publicField(this, "root", new THREE2.Group());
    __publicField(this, "model", null);
    __publicField(this, "bones", {});
    __publicField(this, "stoneMats", []);
    __publicField(this, "bodyOffsetY", 0);
    __publicField(this, "stride", 0);
    __publicField(this, "hitFlash", 0);
  }
  async load(loader, scene) {
    const gltf = await loader.loadAsync("assets/models/guardian_lion.glb");
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const box = new THREE2.Box3().setFromObject(model);
    const size = new THREE2.Vector3();
    box.getSize(size);
    const scale = 3.68 / Math.max(size.y, 1e-4);
    model.scale.setScalar(scale);
    model.updateMatrixWorld(true);
    const scaledBox = new THREE2.Box3().setFromObject(model);
    model.position.y -= scaledBox.min.y;
    model.updateMatrixWorld(true);
    model.traverse((obj) => {
      if (obj instanceof THREE2.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
        const m = obj.material;
        if (m instanceof THREE2.MeshStandardMaterial) {
          m.roughness = THREE2.MathUtils.clamp(m.roughness * 0.82, 0.22, 0.88);
          m.envMapIntensity = 0.88;
          m.needsUpdate = true;
          this.stoneMats.push(m);
        }
      }
    });
    for (const bn of [
      "Body",
      "Head",
      "Jaw",
      "Tail",
      "FrontLeftLeg",
      "FL_Paw",
      "FrontRightLeg",
      "FR_Paw",
      "BackLeftLeg",
      "BL_Paw",
      "BackRightLeg",
      "BR_Paw"
    ]) {
      this.bones[bn] = captureBone(model, bn);
    }
    this.model = model;
    this.root.add(model);
    scene.add(this.root);
  }
  /** Trigger a brief subtle stone impact flash */
  triggerHitFlash() {
    this.hitFlash = 1;
  }
  /** World position of the active attacking front paw (for claw glint & clash sparks) */
  getAttackPawWorld(useRightPaw, out) {
    const rb = useRightPaw ? this.bones.FR_Paw : this.bones.FL_Paw;
    if (rb) {
      rb.bone.getWorldPosition(out);
      return out.add(new THREE2.Vector3(0, -0.18, 0.35));
    }
    return out.copy(this.root.position).add(new THREE2.Vector3(0, 1.8, 1.8));
  }
  /** Animate full welded skinned guardian lion across all boss combat states */
  updatePose(dt, time, state, stateT, moveSpeed, useRightPaw, phase2) {
    if (moveSpeed > 0.25 && state === "prowl") {
      this.stride += dt * (4 + moveSpeed * 0.42);
    }
    let bodyY = 0;
    let bodyX = 0, bodyZ = 0;
    let headX = 0, headY = 0;
    let jawX = 0.04;
    let flX = 0, flPawX = 0;
    let frX = 0, frPawX = 0;
    let blX = 0, brX = 0;
    let tailZ = Math.sin(time * 2) * 0.14;
    if (state === "idle" || state === "recover") {
      const b = Math.sin(time * 1.9);
      bodyY = b * 0.045;
      bodyX = b * 0.025;
      jawX = 0.04 + b * 0.025;
    } else if (state === "prowl") {
      const s = Math.sin(this.stride);
      bodyY = Math.abs(s) * 0.06;
      bodyX = 0.04;
      flX = s * 0.38;
      brX = s * 0.34;
      frX = -s * 0.38;
      blX = -s * 0.34;
      headX = -0.05;
      jawX = 0.08;
      tailZ = Math.sin(this.stride) * 0.2;
    } else if (state === "claw_windup" || state === "delayed_claw_windup") {
      const raise = THREE2.MathUtils.clamp(stateT * 1.55, 0, 1);
      const tremor = state === "delayed_claw_windup" && stateT > 0.45 ? Math.sin(time * 36) * 0.045 : 0;
      bodyY = raise * 0.16;
      bodyX = -0.18 * raise;
      bodyZ = (useRightPaw ? -0.1 : 0.1) * raise + tremor;
      headX = -0.12 * raise;
      headY = (useRightPaw ? -0.16 : 0.16) * raise;
      jawX = 0.16 * raise;
      if (useRightPaw) {
        frX = -1.06 * raise + tremor;
        frPawX = 0.42 * raise;
        flX = 0.1 * raise;
      } else {
        flX = -1.06 * raise + tremor;
        flPawX = 0.42 * raise;
        frX = 0.1 * raise;
      }
      blX = 0.12 * raise;
      brX = 0.12 * raise;
    } else if (state === "claw_strike") {
      bodyY = -0.12;
      bodyX = 0.14;
      bodyZ = useRightPaw ? 0.12 : -0.12;
      headX = 0.12;
      jawX = 0.18;
      if (useRightPaw) {
        frX = 0.56;
        frPawX = -0.18;
        flX = -0.12;
      } else {
        flX = 0.56;
        flPawX = -0.18;
        frX = -0.12;
      }
    } else if (state === "slam_windup") {
      const rear = Math.min(1, stateT * 1.25);
      bodyY = rear * 0.55;
      bodyX = -0.44 * rear;
      headX = -0.18 * rear;
      jawX = 0.18 * rear;
      flX = -0.82 * rear;
      flPawX = 0.32 * rear;
      frX = -0.82 * rear;
      frPawX = 0.32 * rear;
      blX = 0.28 * rear;
      brX = 0.28 * rear;
    } else if (state === "slam_impact") {
      bodyY = -0.24;
      bodyX = 0.18;
      headX = 0.18;
      jawX = 0.14;
      flX = 0.28;
      frX = 0.28;
      blX = -0.16;
      brX = -0.16;
    } else if (state === "staggered") {
      const wobble = Math.sin(time * 12) * 0.03;
      bodyY = -0.32;
      bodyX = 0.18 + wobble;
      bodyZ = Math.sin(time * 5.5) * 0.06;
      headX = 0.34;
      headY = Math.sin(time * 4.5) * 0.12;
      jawX = 0.1;
      flX = 0.34;
      frX = 0.34;
      blX = -0.28;
      brX = -0.28;
    } else if (state === "dead") {
      bodyY = -0.58;
      bodyX = 0.26;
      bodyZ = 0.24;
      headX = 0.42;
      jawX = 0.02;
      flX = 0.48;
      frX = 0.4;
      blX = -0.4;
      brX = -0.46;
    }
    const rate = state === "claw_strike" || state === "slam_impact" ? 22 : 10;
    this.bodyOffsetY = damp(this.bodyOffsetY, bodyY, rate, dt);
    if (this.model) {
      this.model.position.y = this.bodyOffsetY;
    }
    applyBoneEuler(this.bones.Body, bodyX, 0, bodyZ, rate, dt);
    applyBoneEuler(this.bones.Head, headX, headY, 0, rate, dt);
    applyBoneEuler(this.bones.Jaw, jawX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.Tail, 0, 0, tailZ, 8, dt);
    applyBoneEuler(this.bones.FrontLeftLeg, flX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.FL_Paw, flPawX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.FrontRightLeg, frX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.FR_Paw, frPawX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.BackLeftLeg, blX, 0, 0, rate, dt);
    applyBoneEuler(this.bones.BackRightLeg, brX, 0, 0, rate, dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt * 6);
    const glow = this.hitFlash > 0.05 ? this.hitFlash * 0.24 : state === "slam_windup" ? 0.09 + Math.sin(time * 18) * 0.03 : state === "staggered" ? 0.04 + Math.sin(time * 7) * 0.02 : phase2 ? 0.03 : 0;
    const glowCol = this.hitFlash > 0.05 ? "#cfe6e2" : state === "slam_windup" ? "#a83c24" : "#c9a66b";
    for (const sm of this.stoneMats) {
      sm.emissive.set(glowCol);
      sm.emissiveIntensity = glow;
    }
  }
};

// src/environment.ts
import * as THREE3 from "three";
async function buildEnvironment(scene, loader, texLoader) {
  const group = new THREE3.Group();
  group.name = "RainyBambooCourtyard";
  scene.add(group);
  const textures = [];
  const skyGeo = new THREE3.SphereGeometry(115, 28, 18);
  const skyMat = new THREE3.ShaderMaterial({
    side: THREE3.BackSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new THREE3.Color("#86a5ac") },
      uHorizon: { value: new THREE3.Color("#cad8d3") },
      uGround: { value: new THREE3.Color("#475c4b") }
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(mat3(modelMatrix) * position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      varying vec3 vWorldDir;
      void main() {
        float h = clamp(vWorldDir.y, -1.0, 1.0);
        vec3 col = h >= 0.0
          ? mix(uHorizon, uZenith, pow(max(h, 1e-4), 0.55))
          : mix(uHorizon, uGround, pow(max(-h, 1e-4), 0.45));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const skyMesh = new THREE3.Mesh(skyGeo, skyMat);
  skyMesh.frustumCulled = false;
  group.add(skyMesh);
  scene.fog = new THREE3.FogExp2("#71867e", 0.0108);
  const loadTex = (url, isSRGB, repeat) => {
    const t = texLoader.load(url);
    t.wrapS = THREE3.RepeatWrapping;
    t.wrapT = THREE3.RepeatWrapping;
    t.repeat.set(repeat, repeat);
    if (isSRGB) t.colorSpace = THREE3.SRGBColorSpace;
    textures.push(t);
    return t;
  };
  const slabAlbedo = loadTex("assets/textures/irregular_wet_slabs_albedo.png", true, 7);
  const slabNormal = loadTex("assets/textures/irregular_wet_slabs_normal.data.png", false, 7);
  const slabRough = loadTex("assets/textures/irregular_wet_slabs_roughness.data.png", false, 7);
  const arenaGeo = new THREE3.CylinderGeometry(ARENA.RADIUS, ARENA.RADIUS + 0.55, 0.8, 72);
  const arenaMat = new THREE3.MeshStandardMaterial({
    map: slabAlbedo,
    normalMap: slabNormal,
    normalScale: new THREE3.Vector2(1.05, 1.05),
    roughnessMap: slabRough,
    roughness: 0.72,
    metalness: 0.06,
    color: new THREE3.Color("#8e9a97")
  });
  arenaMat.customProgramCacheKey = () => "wet-pavers-cloud-motif-v3";
  arenaMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      `#include <common>
         varying vec3 vArenaWorldPos;`
    ).replace(
      "#include <worldpos_vertex>",
      `#include <worldpos_vertex>
         vArenaWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      `#include <common>
         varying vec3 vArenaWorldPos;
         float puddleHash(vec2 p) {
           return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
         }
         float puddleNoise(vec2 p) {
           vec2 i = floor(p);
           vec2 f = fract(p);
           f = f * f * (3.0 - 2.0 * f);
           float a = puddleHash(i);
           float b = puddleHash(i + vec2(1.0, 0.0));
           float c = puddleHash(i + vec2(0.0, 1.0));
           float d = puddleHash(i + vec2(1.0, 1.0));
           return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
         }
         // Shallow-carved traditional circular cloud-scroll motif in the wet stone pavers
         float carvedCloudMotif(vec2 xz) {
           float r = length(xz);
           float ang = atan(xz.y, xz.x);
           // Subtle chiseled inner & mid border hairlines (very shallow, never thick dark rings)
           float line1 = smoothstep(0.075, 0.015, abs(r - 2.85));
           float line2 = smoothstep(0.085, 0.015, abs(r - 5.45));
           float line3 = smoothstep(0.080, 0.015, abs(r - 8.60));
           // Traditional auspicious cloud-scroll (\u7965\u4E91) wave frieze between r=3.1 and r=5.2
           float band = smoothstep(3.0, 3.35, r) * (1.0 - smoothstep(5.0, 5.35, r));
           float cloudWave = sin(ang * 12.0 + sin(r * 3.8) * 1.15);
           float cloudArc = smoothstep(0.14, 0.02, abs(r - (4.15 + 0.58 * cloudWave)));
           float cloudCurl = smoothstep(0.11, 0.02, abs(r - (4.15 - 0.36 * cos(ang * 12.0 + 0.8))));
           // Subtle central lotus-cloud rosette
           float centerBand = smoothstep(0.6, 1.0, r) * (1.0 - smoothstep(2.4, 2.75, r));
           float rosette = smoothstep(0.11, 0.02, abs(r - (1.75 + 0.34 * cos(ang * 8.0))));
           return clamp(
             (line1 + line2 + line3) * 0.36 +
             band * (cloudArc * 0.45 + cloudCurl * 0.28) +
             centerBand * rosette * 0.36,
             0.0, 0.62
           );
         }`
    ).replace(
      "#include <color_fragment>",
      `#include <color_fragment>
         float pN = puddleNoise(vArenaWorldPos.xz * 0.27) * 0.64 + puddleNoise(vArenaWorldPos.xz * 0.68 + 4.3) * 0.36;
         float puddleMask = smoothstep(0.55, 0.77, pN);
         float motif = carvedCloudMotif(vArenaWorldPos.xz);
         // Weathering breaks up the carved cloud motif naturally across pavers
         float weather = 0.62 + 0.38 * puddleNoise(vArenaWorldPos.xz * 0.9 + 1.7);
         float carvedDepth = motif * weather;
         // Crisp shallow-carved circular cloud-scroll medallion & hairline stone rings
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.66, carvedDepth * 0.85);
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb + vec3(0.055, 0.068, 0.065), smoothstep(0.32, 0.58, carvedDepth) * 0.38);
         // Mirror-like rain puddles catching cool overcast bamboo canopy sky sheen
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.56 + vec3(0.05, 0.075, 0.08), puddleMask * 0.82);
         // Mossy damp stone creeping near outer courtyard rim
         float rimDist = length(vArenaWorldPos.xz);
         float rimMoss = smoothstep(9.2, 12.8, rimDist) * (0.45 + 0.55 * puddleNoise(vArenaWorldPos.xz * 0.82));
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.33, 0.21), rimMoss * 0.46);`
    ).replace(
      "#include <roughnessmap_fragment>",
      `#include <roughnessmap_fragment>
         float pNR = puddleNoise(vArenaWorldPos.xz * 0.27) * 0.64 + puddleNoise(vArenaWorldPos.xz * 0.68 + 4.3) * 0.36;
         float puddleMaskR = smoothstep(0.55, 0.77, pNR);
         float motifR = carvedCloudMotif(vArenaWorldPos.xz);
         // High-contrast wet rain puddles reflecting cool overcast sky while stone ridges stay matte
         roughnessFactor = mix(roughnessFactor, 0.09, puddleMaskR * 0.90);
         roughnessFactor = mix(roughnessFactor, 0.82, motifR * 0.35);
         roughnessFactor = clamp(roughnessFactor, 0.09, 0.88);`
    );
  };
  const arenaMesh = new THREE3.Mesh(arenaGeo, arenaMat);
  arenaMesh.position.y = -0.4;
  arenaMesh.receiveShadow = true;
  group.add(arenaMesh);
  const curbGeo = new THREE3.TorusGeometry(ARENA.RADIUS + 0.14, 0.24, 10, 64);
  curbGeo.rotateX(Math.PI / 2);
  const curbMat = new THREE3.MeshStandardMaterial({
    map: slabAlbedo,
    roughness: 0.84,
    metalness: 0.02,
    color: new THREE3.Color("#7f9082")
  });
  const curbMesh = new THREE3.Mesh(curbGeo, curbMat);
  curbMesh.position.y = 0.05;
  curbMesh.receiveShadow = true;
  group.add(curbMesh);
  const outerGeo = new THREE3.PlaneGeometry(180, 180);
  outerGeo.rotateX(-Math.PI / 2);
  const outerMat = new THREE3.MeshStandardMaterial({
    color: new THREE3.Color("#19281d"),
    roughness: 1,
    metalness: 0,
    envMapIntensity: 0
  });
  const outerGround = new THREE3.Mesh(outerGeo, outerMat);
  outerGround.position.y = -0.14;
  outerGround.receiveShadow = true;
  group.add(outerGround);
  const panoTex = texLoader.load("assets/textures/bamboo_panorama.jpg");
  panoTex.colorSpace = THREE3.SRGBColorSpace;
  panoTex.wrapS = THREE3.MirroredRepeatWrapping;
  panoTex.wrapT = THREE3.ClampToEdgeWrapping;
  panoTex.repeat.set(2, 1);
  textures.push(panoTex);
  const ridgeGeo = new THREE3.CylinderGeometry(32, 32, 28.5, 64, 1, true);
  const ridgeMat = new THREE3.MeshBasicMaterial({
    map: panoTex,
    color: new THREE3.Color("#c2cec8"),
    side: THREE3.BackSide,
    fog: false
  });
  const ridgeMesh = new THREE3.Mesh(ridgeGeo, ridgeMat);
  ridgeMesh.position.y = 10.8;
  ridgeMesh.rotation.y = Math.PI * 0.5;
  group.add(ridgeMesh);
  let seed = 1337;
  const rand = () => {
    seed = seed * 16807 % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const dummy = new THREE3.Object3D();
  const col = new THREE3.Color();
  const brazierLights = [];
  const [gatewayGltf, lanternGltf, boulderGltf] = await Promise.all([
    loader.loadAsync("assets/models/ruined_gateway.glb"),
    loader.loadAsync("assets/models/stone_lantern.glb"),
    loader.loadAsync("assets/models/mossy_boulder.glb")
  ]);
  const prepStone = (root, roughMul = 0.85, envInt = 0.82) => {
    root.traverse((obj) => {
      if (obj instanceof THREE3.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        const m = obj.material;
        if (m instanceof THREE3.MeshStandardMaterial) {
          m.roughness = THREE3.MathUtils.clamp(m.roughness * roughMul, 0.28, 0.9);
          m.envMapIntensity = envInt;
        }
      }
    });
  };
  prepStone(gatewayGltf.scene, 0.84, 0.78);
  prepStone(lanternGltf.scene, 0.84, 0.8);
  prepStone(boulderGltf.scene, 0.8, 0.84);
  const gate = gatewayGltf.scene.clone(true);
  gate.name = "RuinedGateway";
  gate.position.set(0.35, -0.04, -12.6);
  gate.rotation.y = 0.08;
  gate.scale.setScalar(1.12);
  group.add(gate);
  const flameGeo = new THREE3.SphereGeometry(0.11, 10, 8);
  const flameMat = new THREE3.MeshBasicMaterial({ color: new THREE3.Color("#ffcf82") });
  const addLantern = (x, z, rotY, sc, intensity) => {
    const l = lanternGltf.scene.clone(true);
    l.position.set(x, -0.02, z);
    l.rotation.y = rotY;
    l.scale.setScalar(sc);
    group.add(l);
    const flame = new THREE3.Mesh(flameGeo, flameMat);
    flame.position.set(x, 1.98 * sc, z);
    flame.scale.set(0.85, 1.15, 0.85);
    group.add(flame);
    const light = new THREE3.PointLight("#ffbd6b", intensity, 11, 1.75);
    light.position.set(x, 2.02 * sc, z);
    scene.add(light);
    brazierLights.push(light);
  };
  addLantern(-7.4, -3.5, 0.48, 1.08, 4.8);
  addLantern(6.8, -9.8, -0.52, 0.94, 3.6);
  const heroRockPlacements = [
    [-8.6, -2.5, 0.9, 1.15],
    [-6.3, -4.9, 2.1, 0.82],
    [-5.2, 11.4, 0.6, 1.05],
    [5.8, 11.2, 2.4, 1.02],
    [-10.8, 5.8, 1.3, 1.25],
    [10.6, 4.4, 2.9, 1.2],
    [-5.1, -12.1, 0.35, 1.35],
    [5.8, -11.9, 1.95, 1.28]
  ];
  for (const [rx, rz, rotY, sc] of heroRockPlacements) {
    const clone = boulderGltf.scene.clone(true);
    clone.position.set(rx, -0.14, rz);
    clone.rotation.y = rotY;
    clone.scale.set(sc, sc * 0.92, sc);
    group.add(clone);
  }
  const outerRockCount = 14;
  for (let i = 0; i < outerRockCount; i++) {
    const ang = i / outerRockCount * Math.PI * 2 + 0.23;
    const dist = ARENA.RADIUS + 2.2 + i % 3 * 2.1;
    let rx = Math.cos(ang) * dist;
    const rz = Math.sin(ang) * dist;
    if (rz < -10 && Math.abs(rx - 0.35) < 4.2) {
      rx += rx >= 0.35 ? 4.4 : -4.4;
    }
    const clone = boulderGltf.scene.clone(true);
    clone.position.set(rx, -0.22, rz);
    clone.rotation.y = i * 1.41;
    const s = 0.95 + i % 4 * 0.28;
    clone.scale.set(s, s * 0.9, s);
    group.add(clone);
  }
  const bambooCulmAlbedo = texLoader.load("assets/textures/bamboo_culm_albedo.png");
  bambooCulmAlbedo.colorSpace = THREE3.SRGBColorSpace;
  bambooCulmAlbedo.wrapS = THREE3.RepeatWrapping;
  bambooCulmAlbedo.wrapT = THREE3.RepeatWrapping;
  bambooCulmAlbedo.repeat.set(1, 6);
  const bambooCulmNormal = texLoader.load("assets/textures/bamboo_culm_normal.png");
  bambooCulmNormal.wrapS = THREE3.RepeatWrapping;
  bambooCulmNormal.wrapT = THREE3.RepeatWrapping;
  bambooCulmNormal.repeat.set(1, 6);
  const bambooCulmRough = texLoader.load("assets/textures/bamboo_culm_rough.png");
  bambooCulmRough.wrapS = THREE3.RepeatWrapping;
  bambooCulmRough.wrapT = THREE3.RepeatWrapping;
  bambooCulmRough.repeat.set(1, 6);
  const bambooLeafTex = texLoader.load("assets/textures/bamboo_leaf_spray.png");
  bambooLeafTex.colorSpace = THREE3.SRGBColorSpace;
  const fernFrondTex = texLoader.load("assets/textures/fern_frond.png");
  fernFrondTex.colorSpace = THREE3.SRGBColorSpace;
  textures.push(bambooCulmAlbedo, bambooCulmNormal, bambooCulmRough, bambooLeafTex, fernFrondTex);
  const uTimeUniform = { value: 0 };
  const fernGeo = new THREE3.BufferGeometry();
  const fVerts = [];
  const fNorms = [];
  const fUvs = [];
  const fernFronds = 7;
  for (let f = 0; f < fernFronds; f++) {
    const yaw = f / fernFronds * Math.PI * 2 + f % 2 * 0.22;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const px = -sy;
    const pz = cy;
    const len = 0.88 + f % 3 * 0.16;
    const rise = 0.56 + f % 2 * 0.14;
    const hw = 0.26;
    const segs = 3;
    for (let s = 0; s < segs; s++) {
      const t0 = s / segs;
      const t1 = (s + 1) / segs;
      const y0 = Math.sin(t0 * Math.PI * 0.78) * rise;
      const y1 = Math.sin(t1 * Math.PI * 0.78) * rise;
      const p0 = [cy * t0 * len - px * hw, y0, sy * t0 * len - pz * hw];
      const p1 = [cy * t0 * len + px * hw, y0, sy * t0 * len + pz * hw];
      const p2 = [cy * t1 * len + px * hw, y1, sy * t1 * len + pz * hw];
      const p3 = [cy * t1 * len - px * hw, y1, sy * t1 * len - pz * hw];
      fVerts.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
      for (let k = 0; k < 6; k++) fNorms.push(0, 1, 0);
      fUvs.push(0, t0, 1, t0, 1, t1, 0, t0, 1, t1, 0, t1);
    }
  }
  fernGeo.setAttribute("position", new THREE3.Float32BufferAttribute(fVerts, 3));
  fernGeo.setAttribute("normal", new THREE3.Float32BufferAttribute(fNorms, 3));
  fernGeo.setAttribute("uv", new THREE3.Float32BufferAttribute(fUvs, 2));
  const fernMat = new THREE3.MeshBasicMaterial({
    map: fernFrondTex,
    alphaTest: 0.45,
    alphaToCoverage: true,
    color: new THREE3.Color("#96a891"),
    side: THREE3.DoubleSide
  });
  fernMat.customProgramCacheKey = () => "fern-sway-v1";
  fernMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTimeUniform;
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform float uTime;`).replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
         float phase = instanceMatrix[3][0] * 0.5 + instanceMatrix[3][2] * 0.4;
         float bend = position.y * 0.25;
         transformed.x += sin(uTime * 1.6 + phase) * 0.07 * bend;`
    );
  };
  const fernCount = 96;
  const fernMesh = new THREE3.InstancedMesh(fernGeo, fernMat, fernCount);
  fernMesh.receiveShadow = true;
  for (let i = 0; i < fernCount; i++) {
    let fx;
    let fz;
    if (i < 16) {
      const ang = i / 16 * Math.PI * 2;
      const dist = i < 8 ? 1.1 + rand() * 1.4 : 0.8 + rand() * 1.6;
      const cx = i < 8 ? -7.6 : i % 2 === 0 ? -5 : 5.4;
      const cz = i < 8 ? -3.6 : 10.6;
      fx = cx + Math.cos(ang) * dist;
      fz = cz + Math.sin(ang) * dist;
    } else {
      const ang = rand() * Math.PI * 2;
      const dist = ARENA.RADIUS - 0.1 + rand() * 3.8;
      fx = Math.cos(ang) * dist;
      fz = Math.sin(ang) * dist;
    }
    dummy.position.set(fx, -0.02, fz);
    dummy.rotation.set(0, rand() * Math.PI * 2, 0);
    const sc = 0.72 + rand() * 0.75;
    dummy.scale.set(sc, sc * (0.85 + rand() * 0.35), sc);
    dummy.updateMatrix();
    fernMesh.setMatrixAt(i, dummy.matrix);
    col.setHSL(0.28 + (rand() - 0.5) * 0.04, 0.16 + rand() * 0.12, 0.72 + rand() * 0.24);
    fernMesh.setColorAt(i, col);
  }
  fernMesh.instanceMatrix.needsUpdate = true;
  if (fernMesh.instanceColor) fernMesh.instanceColor.needsUpdate = true;
  group.add(fernMesh);
  const fallenLeafGeo = new THREE3.BufferGeometry();
  const flVerts = new Float32Array([
    -0.14,
    2e-3,
    4e-3,
    -0.04,
    6e-3,
    0.015,
    -0.04,
    6e-3,
    -0.013,
    -0.04,
    6e-3,
    0.015,
    0.05,
    5e-3,
    0.012,
    0.05,
    5e-3,
    -0.011,
    -0.04,
    6e-3,
    0.015,
    0.05,
    5e-3,
    -0.011,
    -0.04,
    6e-3,
    -0.013,
    0.05,
    5e-3,
    0.012,
    0.14,
    1e-3,
    1e-3,
    0.05,
    5e-3,
    -0.011
  ]);
  const flNorms = new Float32Array(flVerts.length);
  for (let i = 0; i < flNorms.length; i += 3) flNorms[i + 1] = 1;
  fallenLeafGeo.setAttribute("position", new THREE3.BufferAttribute(flVerts, 3));
  fallenLeafGeo.setAttribute("normal", new THREE3.BufferAttribute(flNorms, 3));
  const fallenLeafMat = new THREE3.MeshStandardMaterial({
    color: new THREE3.Color("#ffffff"),
    roughness: 0.58,
    metalness: 0,
    envMapIntensity: 0.25,
    side: THREE3.DoubleSide
  });
  const fallenLeafCount = 190;
  const fallenLeaves = new THREE3.InstancedMesh(fallenLeafGeo, fallenLeafMat, fallenLeafCount);
  fallenLeaves.receiveShadow = true;
  for (let i = 0; i < fallenLeafCount; i++) {
    const ang = rand() * Math.PI * 2;
    const d = (0.14 + Math.pow(rand(), 0.62) * 0.84) * (ARENA.RADIUS - 0.4);
    dummy.position.set(Math.cos(ang) * d, 0.012 + i % 3 * 1e-3, Math.sin(ang) * d);
    dummy.rotation.set(0, rand() * Math.PI * 2, 0);
    const sc = 0.72 + rand() * 0.82;
    dummy.scale.set(sc, 1, sc * (0.8 + rand() * 0.4));
    dummy.updateMatrix();
    fallenLeaves.setMatrixAt(i, dummy.matrix);
    if (rand() < 0.65) {
      col.setHSL(0.27 + (rand() - 0.5) * 0.05, 0.26 + rand() * 0.1, 0.14 + rand() * 0.08);
    } else {
      col.setHSL(0.14 + (rand() - 0.5) * 0.04, 0.28 + rand() * 0.1, 0.18 + rand() * 0.08);
    }
    fallenLeaves.setColorAt(i, col);
  }
  fallenLeaves.instanceMatrix.needsUpdate = true;
  if (fallenLeaves.instanceColor) fallenLeaves.instanceColor.needsUpdate = true;
  group.add(fallenLeaves);
  const bambooCount = 86;
  const culmGeo = new THREE3.CylinderGeometry(0.072, 0.128, 17.5, 14, 18);
  culmGeo.translate(0, 8.75, 0);
  const cPos = culmGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const y = cPos.getY(i);
    const hT = y / 17.5;
    const segPhase = Math.abs(Math.sin(y * 1.9));
    const nodeBulge = segPhase < 0.11 ? 1.13 : 1;
    const bendX = hT * hT * 0.65;
    cPos.setX(i, cPos.getX(i) * nodeBulge + bendX);
    cPos.setZ(i, cPos.getZ(i) * nodeBulge);
  }
  culmGeo.computeVertexNormals();
  const bambooMat = new THREE3.MeshStandardMaterial({
    map: bambooCulmAlbedo,
    normalMap: bambooCulmNormal,
    normalScale: new THREE3.Vector2(1.15, 1.15),
    roughnessMap: bambooCulmRough,
    color: new THREE3.Color("#d4dfd0"),
    roughness: 0.78,
    metalness: 0.02,
    envMapIntensity: 0.3
  });
  bambooMat.customProgramCacheKey = () => "bamboo-sway-v4";
  bambooMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTimeUniform;
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform float uTime;`).replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
         float hNorm = clamp(position.y / 16.5, 0.0, 1.0);
         float phase = instanceMatrix[3][0] * 0.35 + instanceMatrix[3][2] * 0.27;
         float sway = sin(uTime * 1.15 + phase) * 0.34 * hNorm * hNorm;
         transformed.x += sway;
         transformed.z += sway * 0.42;`
    );
  };
  const bambooCulms = new THREE3.InstancedMesh(culmGeo, bambooMat, bambooCount);
  bambooCulms.castShadow = false;
  bambooCulms.receiveShadow = false;
  const leafGeo = new THREE3.BufferGeometry();
  const leafVerts = [];
  const leafNorms = [];
  const leafUvs = [];
  const spraySpecs = [
    { yaw: 0, size: 2.35, tilt: 0.36 },
    { yaw: 1.08, size: 2.15, tilt: 0.46 },
    { yaw: 2.18, size: 2.4, tilt: 0.32 }
  ];
  for (const sp of spraySpecs) {
    const cy = Math.cos(sp.yaw);
    const sy = Math.sin(sp.yaw);
    const hs = sp.size * 0.5;
    const drop = sp.size * 0.85;
    const out = Math.sin(sp.tilt) * drop;
    const p0 = [-cy * hs, 0, -sy * hs];
    const p1 = [cy * hs, 0, sy * hs];
    const p2 = [cy * hs - sy * out, -drop, sy * hs + cy * out];
    const p3 = [-cy * hs - sy * out, -drop, -sy * hs + cy * out];
    leafVerts.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
    for (let k = 0; k < 6; k++) leafNorms.push(0, 0.85, 0.5);
    leafUvs.push(0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0);
  }
  leafGeo.setAttribute("position", new THREE3.Float32BufferAttribute(leafVerts, 3));
  leafGeo.setAttribute("normal", new THREE3.Float32BufferAttribute(leafNorms, 3));
  leafGeo.setAttribute("uv", new THREE3.Float32BufferAttribute(leafUvs, 2));
  const leafMat = new THREE3.MeshBasicMaterial({
    map: bambooLeafTex,
    alphaTest: 0.46,
    alphaToCoverage: true,
    color: new THREE3.Color("#92a58c"),
    fog: false,
    side: THREE3.DoubleSide
  });
  leafMat.customProgramCacheKey = () => "bamboo-leaf-sway-v4";
  leafMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTimeUniform;
    shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform float uTime;`).replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
         float phase = instanceMatrix[3][0] * 0.35 + instanceMatrix[3][2] * 0.27;
         transformed.x += sin(uTime * 1.15 + phase) * 0.30;
         transformed.z += cos(uTime * 1.05 + phase) * 0.18;`
    );
  };
  const bambooLeaves = new THREE3.InstancedMesh(leafGeo, leafMat, bambooCount * 2);
  const clumpCenters = [
    [-12.6, -7.8, 12],
    [-14.2, -1.6, 10],
    [-13.4, 5.2, 8],
    [-9.2, -12.6, 10],
    [11.8, -8.8, 12],
    [14, -1.8, 10],
    [13.4, 5.4, 8],
    [8.8, -12.8, 10],
    [-4.8, 14.5, 3],
    [5.4, 14.2, 3]
  ];
  let idx = 0;
  for (const [cx, cz, cnt] of clumpCenters) {
    for (let j = 0; j < cnt && idx < bambooCount; j++, idx++) {
      const bx = cx + (rand() - 0.5) * 3.8;
      const bz = cz + (rand() - 0.5) * 3.4;
      const scaleY = 0.88 + rand() * 0.52;
      const scaleXZ = 0.72 + rand() * 0.58;
      dummy.position.set(bx, -0.45, bz);
      dummy.rotation.set((rand() - 0.5) * 0.11, rand() * Math.PI * 2, (rand() - 0.5) * 0.11);
      dummy.scale.set(scaleXZ, scaleY, scaleXZ);
      dummy.updateMatrix();
      bambooCulms.setMatrixAt(idx, dummy.matrix);
      col.setHSL(0.28 + (rand() - 0.5) * 0.04, 0.2 + rand() * 0.12, 0.42 + rand() * 0.2);
      bambooCulms.setColorAt(idx, col);
      for (let k = 0; k < 2; k++) {
        const h = (4.8 + k * 3.2 + rand() * 1.8) * scaleY;
        dummy.position.set(bx + (rand() - 0.5) * 0.65, h, bz + (rand() - 0.5) * 0.65);
        dummy.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
        const ls = 1.25 + rand() * 0.85;
        dummy.scale.set(ls, ls * 0.94, ls);
        dummy.updateMatrix();
        bambooLeaves.setMatrixAt(idx * 2 + k, dummy.matrix);
        col.setHSL(0.29 + (rand() - 0.5) * 0.03, 0.1 + rand() * 0.08, 0.76 + rand() * 0.2);
        bambooLeaves.setColorAt(idx * 2 + k, col);
      }
    }
  }
  bambooCulms.instanceMatrix.needsUpdate = true;
  if (bambooCulms.instanceColor) bambooCulms.instanceColor.needsUpdate = true;
  bambooLeaves.instanceMatrix.needsUpdate = true;
  if (bambooLeaves.instanceColor) bambooLeaves.instanceColor.needsUpdate = true;
  group.add(bambooCulms);
  group.add(bambooLeaves);
  const rainCount = 440;
  const rainGeo = new THREE3.BufferGeometry();
  const rainStarts = new Float32Array(rainCount * 6);
  const rainSeeds = new Float32Array(rainCount * 2);
  for (let i = 0; i < rainCount; i++) {
    const rx = (rand() - 0.5) * 30;
    const ry = rand() * 16;
    const rz = (rand() - 0.5) * 30;
    const len = 0.4 + rand() * 0.34;
    const s = rand();
    rainStarts[i * 6 + 0] = rx;
    rainStarts[i * 6 + 1] = ry + len;
    rainStarts[i * 6 + 2] = rz;
    rainStarts[i * 6 + 3] = rx - 0.075;
    rainStarts[i * 6 + 4] = ry;
    rainStarts[i * 6 + 5] = rz - 0.03;
    rainSeeds[i * 2 + 0] = s;
    rainSeeds[i * 2 + 1] = s;
  }
  rainGeo.setAttribute("position", new THREE3.BufferAttribute(rainStarts, 3));
  rainGeo.setAttribute("aSeed", new THREE3.BufferAttribute(rainSeeds, 1));
  const rainMat = new THREE3.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: uTimeUniform,
      uCenter: { value: new THREE3.Vector3() },
      uColor: { value: new THREE3.Color("#c8dcd6") }
    },
    vertexShader: `
      attribute float aSeed;
      uniform float uTime;
      uniform vec3 uCenter;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        float fallSpeed = 14.0 + aSeed * 4.5;
        p.y = mod(p.y - uTime * fallSpeed, 16.0);
        p.x += uCenter.x;
        p.z += uCenter.z;
        vAlpha = 0.035 + 0.055 * smoothstep(0.0, 2.8, p.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(uColor, vAlpha);
      }
    `
  });
  const rainLines = new THREE3.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  group.add(rainLines);
  const rippleGeo = new THREE3.RingGeometry(0.155, 0.166, 32);
  rippleGeo.rotateX(-Math.PI / 2);
  const rippleCount = 26;
  const ripples = [];
  for (let i = 0; i < rippleCount; i++) {
    const mat = new THREE3.MeshBasicMaterial({
      color: new THREE3.Color("#dcebe6"),
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    });
    const m = new THREE3.Mesh(rippleGeo, mat);
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * (ARENA.RADIUS - 1);
    m.position.set(Math.cos(a) * d, 0.015, Math.sin(a) * d);
    group.add(m);
    ripples.push({ mesh: m, mat, age: rand() * 0.9, life: 0.7 + rand() * 0.5 });
  }
  return {
    group,
    brazierLights,
    textures,
    update(time, dt, focusPos) {
      uTimeUniform.value = time;
      rainMat.uniforms.uCenter.value.set(focusPos.x, 0, focusPos.z);
      for (let i = 0; i < brazierLights.length; i++) {
        const base = i === 0 ? 4.2 : 3.4;
        brazierLights[i].intensity = base + Math.sin(time * 7.8 + i * 2.1) * 0.45 + Math.cos(time * 13.1 + i) * 0.25;
      }
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        rp.age += dt;
        if (rp.age >= rp.life) {
          rp.age = 0;
          const a = Math.random() * Math.PI * 2;
          const d = Math.sqrt(Math.random()) * (ARENA.RADIUS - 1.2);
          rp.mesh.position.set(Math.cos(a) * d, 0.015, Math.sin(a) * d);
        }
        const t = rp.age / rp.life;
        const s = 0.35 + t * 2;
        rp.mesh.scale.set(s, 1, s);
        rp.mat.opacity = Math.sin(t * Math.PI) * 0.16;
      }
    }
  };
}

// src/hud.ts
function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? "0" : ""}${rem}`;
}
var HudController = class {
  constructor(callbacks) {
    __publicField(this, "hudTop", document.getElementById("hud-top"));
    __publicField(this, "hudBottom", document.getElementById("hud-bottom"));
    __publicField(this, "titleOverlay", document.getElementById("title-overlay"));
    __publicField(this, "pauseOverlay", document.getElementById("pause-overlay"));
    __publicField(this, "endOverlay", document.getElementById("end-overlay"));
    __publicField(this, "btnStart", document.getElementById("btn-start"));
    __publicField(this, "btnPlayAgain", document.getElementById("btn-play-again"));
    __publicField(this, "btnMute", document.getElementById("btn-mute"));
    __publicField(this, "iconSoundOn", document.getElementById("icon-sound-on"));
    __publicField(this, "iconSoundOff", document.getElementById("icon-sound-off"));
    __publicField(this, "btnPauseHud", document.getElementById("btn-pause-hud"));
    __publicField(this, "btnResume", document.getElementById("btn-resume"));
    __publicField(this, "btnRestartPause", document.getElementById("btn-restart-pause"));
    __publicField(this, "btnMutePause", document.getElementById("btn-mute-pause"));
    __publicField(this, "bossHpFill", document.getElementById("boss-hp-fill"));
    __publicField(this, "pip0", document.getElementById("parry-pip-0"));
    __publicField(this, "pip1", document.getElementById("parry-pip-1"));
    __publicField(this, "playerHpFill", document.getElementById("player-hp-fill"));
    __publicField(this, "actionCue", document.getElementById("action-cue"));
    __publicField(this, "cueTimer", 0);
    __publicField(this, "endEyebrow", document.getElementById("end-eyebrow"));
    __publicField(this, "endTitle", document.getElementById("end-title"));
    __publicField(this, "endSubtitle", document.getElementById("end-subtitle"));
    __publicField(this, "statTime", document.getElementById("stat-time"));
    __publicField(this, "statParries", document.getElementById("stat-parries"));
    __publicField(this, "statStaggers", document.getElementById("stat-staggers"));
    this.btnStart.addEventListener("click", () => {
      if (!this.btnStart.disabled) callbacks.onStart();
    });
    this.btnPlayAgain.addEventListener("click", () => callbacks.onRestart());
    this.btnPauseHud.addEventListener("click", () => callbacks.onTogglePause());
    this.btnResume.addEventListener("click", () => callbacks.onTogglePause());
    this.btnRestartPause.addEventListener("click", () => callbacks.onRestart());
    const handleMute = () => {
      const muted = callbacks.onToggleMute();
      this.setMutedLabel(muted);
    };
    this.btnMute.addEventListener("click", handleMute);
    this.btnMutePause.addEventListener("click", handleMute);
    if (window.matchMedia("(pointer: coarse)").matches) {
      const mobileMarkup = `
        <div class="ctrl-item"><strong>\u79FB\u52A8</strong>\u89E6\u63A7\u65B9\u5411\u952E</div>
        <div class="ctrl-item"><strong>\u6325\u5251</strong>A \u952E</div>
        <div class="ctrl-item"><strong>\u5F39\u53CD\u5229\u722A</strong>\u7425\u73C0\u95EA\u5149\u65F6\u6309 B \u952E</div>
        <div class="ctrl-item"><strong>\u95EA\u907F\u9707\u5730</strong>X \u952E</div>
      `;
      const titleCtrls = document.getElementById("title-controls");
      const pauseCtrls = document.getElementById("pause-controls");
      if (titleCtrls) titleCtrls.innerHTML = mobileMarkup;
      if (pauseCtrls) pauseCtrls.innerHTML = mobileMarkup;
    }
  }
  /** Unlock the Start CTA once WebGL2 shader warm-up finishes */
  setReady() {
    this.btnStart.disabled = false;
    this.btnStart.dataset.gate = "ready";
    this.btnStart.textContent = "\u5F00\u59CB\u8BD5\u5251";
  }
  setMutedLabel(muted) {
    if (this.iconSoundOn) this.iconSoundOn.style.display = muted ? "none" : "block";
    if (this.iconSoundOff) this.iconSoundOff.style.display = muted ? "block" : "none";
    this.btnMute.setAttribute("aria-label", muted ? "\u5F00\u542F\u97F3\u6548" : "\u9759\u97F3");
    this.btnMute.setAttribute("title", muted ? "\u5F00\u542F\u97F3\u6548" : "\u9759\u97F3");
    this.btnMutePause.textContent = muted ? "\u97F3\u6548\uFF1A\u5173" : "\u97F3\u6548\uFF1A\u5F00";
  }
  setPaused(paused) {
    this.pauseOverlay.classList.toggle("hidden", !paused);
  }
  /** Update thin boss bar, unobtrusive player bar, and overlay visibility */
  sync(snap) {
    const isPlaying = snap.screen === "playing";
    this.hudTop.classList.toggle("hud-hidden", !isPlaying);
    this.hudBottom.classList.toggle("hud-hidden", !isPlaying);
    this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
    this.endOverlay.classList.toggle("hidden", snap.screen !== "gameover");
    if (!isPlaying) {
      this.pauseOverlay.classList.add("hidden");
      this.actionCue.classList.remove("visible");
      this.cueTimer = 0;
    }
    const bossPct = Math.max(0, Math.min(100, snap.bossHp / snap.bossMaxHp * 100));
    this.bossHpFill.style.width = `${bossPct.toFixed(1)}%`;
    this.bossHpFill.classList.toggle("staggered", snap.bossState === "staggered");
    if (snap.bossState === "staggered") {
      this.pip0.classList.add("filled");
      this.pip1.classList.add("filled");
    } else {
      this.pip0.classList.toggle("filled", snap.parryCount >= 1);
      this.pip1.classList.toggle("filled", snap.parryCount >= 2);
    }
    const playerPct = Math.max(0, Math.min(100, snap.playerHp / snap.playerMaxHp * 100));
    this.playerHpFill.style.width = `${playerPct.toFixed(1)}%`;
  }
  /** Briefly flash a concise localized combat cue near the projected 3D action */
  showActionCue(text, screenX, screenY, danger = false, duration = 0.9) {
    const padX = 76;
    const clampedX = Math.max(padX, Math.min(window.innerWidth - padX, screenX));
    const clampedY = Math.max(72, Math.min(window.innerHeight - 84, screenY));
    this.actionCue.style.left = `${Math.round(clampedX)}px`;
    this.actionCue.style.top = `${Math.round(clampedY)}px`;
    this.actionCue.textContent = text;
    this.actionCue.classList.toggle("danger", danger);
    this.actionCue.classList.remove("visible");
    void this.actionCue.offsetWidth;
    this.actionCue.classList.add("visible");
    this.cueTimer = duration;
  }
  /** Update end-of-trial summary screen in Simplified Chinese */
  showEndScreen(outcome, elapsed, parries, staggers) {
    const won = outcome === "victory";
    this.endEyebrow.textContent = won ? "\u8BD5\u5251\u544A\u6377" : "\u529F\u4E8F\u4E00\u7BD1";
    this.endTitle.textContent = won ? "\u80DC\u8D1F\u5DF2\u5206" : "\u8D25\u5317";
    this.endTitle.classList.toggle("victory", won);
    this.endTitle.classList.toggle("defeat", !won);
    this.endSubtitle.textContent = won ? "\u9752\u950B\u7834\u77F3\uFF0C\u9547\u6D77\u77F3\u72EE\u4F0F\u9996\u96E8\u4E2D\u3002" : "\u77F3\u72EE\u5A01\u52BF\u672A\u51CF\uFF0C\u4E14\u89C2\u5176\u7425\u73C0\u722A\u5149\u4E0E\u9707\u5730\u7EA2\u5708\u3002";
    this.statTime.textContent = formatTime(elapsed);
    this.statParries.textContent = String(parries);
    this.statStaggers.textContent = String(staggers);
  }
  tick(dt) {
    if (this.cueTimer > 0) {
      this.cueTimer -= dt;
      if (this.cueTimer <= 0) {
        this.actionCue.classList.remove("visible");
      }
    }
  }
};

// src/shaderWarmup.ts
import * as THREE4 from "three";
async function warmupShaders({
  renderer,
  scene,
  camera,
  composer,
  deferredObjects = [],
  textures = []
}) {
  const savedState = [];
  const liveVisibleLights = /* @__PURE__ */ new Set();
  scene.traverseVisible((obj) => {
    if (obj instanceof THREE4.Light) liveVisibleLights.add(obj);
  });
  const stagingGroup = new THREE4.Group();
  stagingGroup.name = "_ShaderWarmupStaging";
  for (const obj of deferredObjects) {
    if (!obj.parent) stagingGroup.add(obj);
  }
  if (stagingGroup.children.length > 0) scene.add(stagingGroup);
  const prevTarget = renderer.getRenderTarget();
  const usesOffscreenPass = composer !== void 0 && composer.passes.filter((pass) => pass.enabled).length > 1;
  try {
    scene.traverse((obj) => {
      if (obj instanceof THREE4.Light) {
        if (obj.visible && !liveVisibleLights.has(obj)) {
          savedState.push({
            obj,
            visible: obj.visible,
            frustumCulled: obj.frustumCulled
          });
          obj.visible = false;
        }
        return;
      }
      if (obj instanceof THREE4.Camera) return;
      if (!obj.visible || obj.frustumCulled) {
        savedState.push({
          obj,
          visible: obj.visible,
          frustumCulled: obj.frustumCulled
        });
        obj.visible = true;
        obj.frustumCulled = false;
      }
    });
    for (const tex of textures) renderer.initTexture(tex);
    if (usesOffscreenPass && composer) {
      renderer.setRenderTarget(composer.readBuffer);
    }
    await renderer.compileAsync(scene, camera);
    if (usesOffscreenPass) renderer.setRenderTarget(prevTarget);
    if (composer) composer.render();
    else renderer.render(scene, camera);
    await new Promise((resolve) => {
      let done = false;
      const fin = () => {
        if (!done) {
          done = true;
          resolve();
        }
      };
      requestAnimationFrame(fin);
      setTimeout(fin, 120);
    });
  } finally {
    if (usesOffscreenPass) renderer.setRenderTarget(prevTarget);
    for (const entry of savedState) {
      entry.obj.visible = entry.visible;
      entry.obj.frustumCulled = entry.frustumCulled;
    }
    if (stagingGroup.parent) {
      for (const child of [...stagingGroup.children]) stagingGroup.remove(child);
      scene.remove(stagingGroup);
    }
  }
}

// src/vfx.ts
import * as THREE5 from "three";
var CombatVfx = class {
  constructor(scene) {
    __publicField(this, "group", new THREE5.Group());
    __publicField(this, "sparkMesh");
    __publicField(this, "sparks", []);
    __publicField(this, "maxSparks", 140);
    __publicField(this, "dummy", new THREE5.Object3D());
    __publicField(this, "tmpColor", new THREE5.Color());
    // Sword slash arc visual
    __publicField(this, "slashArcMesh");
    __publicField(this, "slashArcMat");
    __publicField(this, "slashArcAge", 99);
    __publicField(this, "slashArcLife", 0.18);
    // Subtle amber claw glint telegraph (tight tapered diamond glint near attacking paw)
    __publicField(this, "glintGroup", new THREE5.Group());
    __publicField(this, "glintCoreMat");
    __publicField(this, "glintStreakMat");
    // Sharp, small white-blue parry spark flash at blade-claw contact point
    __publicField(this, "parryFlashGroup", new THREE5.Group());
    __publicField(this, "parryFlashCoreMat");
    __publicField(this, "parryFlashRayMat");
    __publicField(this, "parryFlashAge", 99);
    __publicField(this, "parryFlashLife", 0.16);
    // Dodgeable ground slam AOE ring & expanding shockwave
    __publicField(this, "slamTelegraphMesh");
    __publicField(this, "slamTelegraphMat");
    __publicField(this, "shockwaveMesh");
    __publicField(this, "shockwaveMat");
    __publicField(this, "shockwaveAge", 99);
    __publicField(this, "shockwaveLife", 0.5);
    // Grounding contact shadows under player and boss
    __publicField(this, "playerShadow");
    __publicField(this, "bossShadow");
    this.group.name = "CombatVfx";
    scene.add(this.group);
    const sparkGeo = new THREE5.OctahedronGeometry(0.036, 0);
    sparkGeo.scale(0.45, 0.45, 3.6);
    const sparkMat = new THREE5.MeshBasicMaterial({
      color: "#ffffff",
      transparent: true,
      opacity: 0.92,
      blending: THREE5.AdditiveBlending,
      depthWrite: false
    });
    this.sparkMesh = new THREE5.InstancedMesh(sparkGeo, sparkMat, this.maxSparks);
    this.sparkMesh.frustumCulled = false;
    this.sparkMesh.instanceMatrix.setUsage(THREE5.DynamicDrawUsage);
    for (let i = 0; i < this.maxSparks; i++) {
      this.sparks.push({
        active: false,
        pos: new THREE5.Vector3(),
        vel: new THREE5.Vector3(),
        age: 1,
        life: 1,
        scale: 1
      });
      this.dummy.position.set(0, -100, 0);
      this.dummy.scale.set(1e-3, 1e-3, 1e-3);
      this.dummy.updateMatrix();
      this.sparkMesh.setMatrixAt(i, this.dummy.matrix);
      this.sparkMesh.setColorAt(i, this.tmpColor.set("#d8f2ff"));
    }
    this.sparkMesh.instanceMatrix.needsUpdate = true;
    if (this.sparkMesh.instanceColor) this.sparkMesh.instanceColor.needsUpdate = true;
    this.group.add(this.sparkMesh);
    const arcGeo = new THREE5.RingGeometry(1.18, 1.88, 24, 1, -Math.PI * 0.38, Math.PI * 0.76);
    arcGeo.rotateX(-Math.PI / 2);
    this.slashArcMat = new THREE5.MeshBasicMaterial({
      color: new THREE5.Color("#c6ebe0"),
      transparent: true,
      opacity: 0,
      side: THREE5.DoubleSide,
      blending: THREE5.AdditiveBlending,
      depthWrite: false
    });
    this.slashArcMesh = new THREE5.Mesh(arcGeo, this.slashArcMat);
    this.slashArcMesh.visible = false;
    this.group.add(this.slashArcMesh);
    const diamondGeo = new THREE5.BufferGeometry();
    const dVerts = new Float32Array([
      0,
      0.34,
      0,
      0.045,
      0,
      0,
      -0.045,
      0,
      0,
      0,
      -0.34,
      0,
      -0.045,
      0,
      0,
      0.045,
      0,
      0,
      0.34,
      0,
      0,
      0,
      -0.045,
      0,
      0,
      0.045,
      0,
      -0.34,
      0,
      0,
      0,
      0.045,
      0,
      0,
      -0.045,
      0
    ]);
    diamondGeo.setAttribute("position", new THREE5.BufferAttribute(dVerts, 3));
    this.glintStreakMat = new THREE5.MeshBasicMaterial({
      color: new THREE5.Color("#e89834"),
      transparent: true,
      opacity: 0.75,
      blending: THREE5.AdditiveBlending,
      depthWrite: false,
      side: THREE5.DoubleSide
    });
    const glintStar = new THREE5.Mesh(diamondGeo, this.glintStreakMat);
    const coreGeo = new THREE5.CircleGeometry(0.1, 14);
    this.glintCoreMat = new THREE5.MeshBasicMaterial({
      color: new THREE5.Color("#ffcf78"),
      transparent: true,
      opacity: 0.88,
      blending: THREE5.AdditiveBlending,
      depthWrite: false,
      side: THREE5.DoubleSide
    });
    const glintCore = new THREE5.Mesh(coreGeo, this.glintCoreMat);
    this.glintGroup.add(glintStar, glintCore);
    this.glintGroup.visible = false;
    this.group.add(this.glintGroup);
    const pRayGeo = new THREE5.BufferGeometry();
    const pVerts = new Float32Array([
      0,
      0.44,
      0,
      0.032,
      0,
      0,
      -0.032,
      0,
      0,
      0,
      -0.44,
      0,
      -0.032,
      0,
      0,
      0.032,
      0,
      0,
      0.44,
      0,
      0,
      0,
      -0.032,
      0,
      0,
      0.032,
      0,
      -0.44,
      0,
      0,
      0,
      0.032,
      0,
      0,
      -0.032,
      0,
      0.24,
      0.24,
      0,
      0.02,
      -0.02,
      0,
      -0.02,
      0.02,
      0,
      -0.24,
      -0.24,
      0,
      -0.02,
      0.02,
      0,
      0.02,
      -0.02,
      0,
      -0.24,
      0.24,
      0,
      -0.02,
      -0.02,
      0,
      0.02,
      0.02,
      0,
      0.24,
      -0.24,
      0,
      0.02,
      0.02,
      0,
      -0.02,
      -0.02,
      0
    ]);
    pRayGeo.setAttribute("position", new THREE5.BufferAttribute(pVerts, 3));
    this.parryFlashRayMat = new THREE5.MeshBasicMaterial({
      color: new THREE5.Color("#8cd4ff"),
      transparent: true,
      opacity: 0.95,
      blending: THREE5.AdditiveBlending,
      depthWrite: false,
      side: THREE5.DoubleSide
    });
    const pCoreGeo = new THREE5.CircleGeometry(0.09, 14);
    this.parryFlashCoreMat = new THREE5.MeshBasicMaterial({
      color: new THREE5.Color("#f4fbff"),
      transparent: true,
      opacity: 1,
      blending: THREE5.AdditiveBlending,
      depthWrite: false,
      side: THREE5.DoubleSide
    });
    this.parryFlashGroup.add(
      new THREE5.Mesh(pRayGeo, this.parryFlashRayMat),
      new THREE5.Mesh(pCoreGeo, this.parryFlashCoreMat)
    );
    this.parryFlashGroup.visible = false;
    this.group.add(this.parryFlashGroup);
    const slamGeo = new THREE5.PlaneGeometry(1, 1);
    slamGeo.rotateX(-Math.PI / 2);
    this.slamTelegraphMat = new THREE5.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uProgress: { value: 0 },
        uColorOuter: { value: new THREE5.Color("#c94330") },
        uColorInner: { value: new THREE5.Color("#e08448") }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uProgress;
        uniform vec3 uColorOuter;
        uniform vec3 uColorInner;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          if (d > 1.0) discard;
          float outerBorder = smoothstep(0.90, 0.97, d) * (1.0 - smoothstep(0.97, 1.0, d));
          float fillWave = smoothstep(uProgress - 0.06, uProgress, d) * (1.0 - smoothstep(uProgress, uProgress + 0.025, d));
          float baseFill = (1.0 - d) * 0.16 * uProgress;
          vec3 col = mix(uColorOuter, uColorInner, fillWave);
          float alpha = clamp(outerBorder * 0.85 + fillWave * 0.72 + baseFill, 0.0, 0.82);
          gl_FragColor = vec4(col, alpha);
        }
      `
    });
    this.slamTelegraphMesh = new THREE5.Mesh(slamGeo, this.slamTelegraphMat);
    this.slamTelegraphMesh.position.y = 0.032;
    this.slamTelegraphMesh.visible = false;
    this.group.add(this.slamTelegraphMesh);
    const swGeo = new THREE5.RingGeometry(0.76, 1, 40);
    swGeo.rotateX(-Math.PI / 2);
    this.shockwaveMat = new THREE5.MeshBasicMaterial({
      color: new THREE5.Color("#d68452"),
      transparent: true,
      opacity: 0,
      blending: THREE5.AdditiveBlending,
      depthWrite: false,
      side: THREE5.DoubleSide
    });
    this.shockwaveMesh = new THREE5.Mesh(swGeo, this.shockwaveMat);
    this.shockwaveMesh.position.y = 0.055;
    this.shockwaveMesh.visible = false;
    this.group.add(this.shockwaveMesh);
    const makeShadow = (width, length, opacity) => {
      const geo = new THREE5.PlaneGeometry(width, length);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE5.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        uniforms: { uOpacity: { value: opacity } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uOpacity;
          varying vec2 vUv;
          void main() {
            float d = length(vUv - 0.5) * 2.0;
            float core = (1.0 - smoothstep(0.08, 0.65, d)) * 0.55;
            float soft = (1.0 - smoothstep(0.20, 1.0, d)) * 0.45;
            float a = (core + soft) * uOpacity;
            gl_FragColor = vec4(0.03, 0.04, 0.04, a);
          }
        `
      });
      const mesh = new THREE5.Mesh(geo, mat);
      mesh.position.y = 0.022;
      this.group.add(mesh);
      return mesh;
    };
    this.playerShadow = makeShadow(1.32, 1.32, 0.64);
    this.bossShadow = makeShadow(3.15, 4.35, 0.7);
  }
  /** Trigger sharp, small white-blue parry spark flash at contact point */
  triggerParrySpark(pos, camera) {
    this.parryFlashAge = 0;
    this.parryFlashGroup.visible = true;
    this.parryFlashGroup.position.copy(pos);
    this.parryFlashGroup.quaternion.copy(camera.quaternion);
    this.parryFlashGroup.rotation.z += Math.random() * Math.PI;
    this.parryFlashGroup.scale.setScalar(0.85);
    this.parryFlashCoreMat.opacity = 1;
    this.parryFlashRayMat.opacity = 0.95;
  }
  /** Emit a crisp burst of contact sparks */
  emitSparks(pos, kind, count) {
    let spawned = 0;
    for (let i = 0; i < this.maxSparks && spawned < count; i++) {
      const p = this.sparks[i];
      if (p.active) continue;
      p.active = true;
      p.age = 0;
      p.pos.copy(pos);
      const ang = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.15) * Math.PI * 0.62;
      const speed = kind === "parry" ? 8 + Math.random() * 7.5 : kind === "slam" ? 5.5 + Math.random() * 6 : 4 + Math.random() * 4.5;
      p.vel.set(
        Math.cos(ang) * Math.cos(elev) * speed,
        Math.abs(Math.sin(elev)) * speed + (kind === "slam" ? 3 : 1.2),
        Math.sin(ang) * Math.cos(elev) * speed
      );
      p.life = kind === "parry" ? 0.24 + Math.random() * 0.16 : 0.18 + Math.random() * 0.16;
      p.scale = kind === "parry" ? 0.75 + Math.random() * 0.45 : kind === "hurt" ? 0.45 + Math.random() * 0.3 : 0.6 + Math.random() * 0.4;
      if (kind === "parry") {
        this.tmpColor.set(Math.random() > 0.35 ? "#eef8ff" : "#7ac8ff");
      } else if (kind === "slash") {
        this.tmpColor.set(Math.random() > 0.45 ? "#e4f4f0" : "#f2d9a0");
      } else if (kind === "slam") {
        this.tmpColor.set(Math.random() > 0.45 ? "#d98a52" : "#c7c2b8");
      } else {
        this.tmpColor.set("#d97862");
      }
      this.sparkMesh.setColorAt(i, this.tmpColor);
      spawned++;
    }
    if (this.sparkMesh.instanceColor) this.sparkMesh.instanceColor.needsUpdate = true;
  }
  /** Trigger a subtle celadon sword-slash crescent */
  triggerSlashArc(pos, yaw, comboStep) {
    this.slashArcAge = 0;
    this.slashArcMesh.visible = true;
    this.slashArcMesh.position.set(pos.x, pos.y + 1.05, pos.z);
    this.slashArcMesh.rotation.set(
      comboStep === 1 ? -0.22 : 0.18,
      yaw - Math.PI * 0.5,
      comboStep === 1 ? 0.28 : -0.25
    );
    this.slashArcMat.opacity = 0.58;
  }
  /** Update subtle amber claw glint at boss paw during claw telegraph */
  setParryGlint(visible, worldPos, camera, delayed, pulse) {
    this.glintGroup.visible = visible;
    if (!visible) return;
    this.glintGroup.position.copy(worldPos);
    this.glintGroup.quaternion.copy(camera.quaternion);
    const s = 0.48 + pulse * 0.58;
    this.glintGroup.scale.setScalar(s);
    const alpha = THREE5.MathUtils.clamp(0.28 + pulse * 0.62, 0.22, 0.9);
    this.glintCoreMat.opacity = alpha;
    this.glintStreakMat.opacity = alpha * 0.85;
    if (delayed && pulse < 0.72) {
      this.glintCoreMat.color.set("#d98d36");
      this.glintStreakMat.color.set("#b86d24");
    } else {
      this.glintCoreMat.color.set("#ffdf9e");
      this.glintStreakMat.color.set("#e89a38");
    }
    this.glintGroup.rotation.z += 0.04;
  }
  /** Update dodgeable ground slam AOE warning ring on the wet stone */
  setSlamTelegraph(visible, center, radius, progress) {
    this.slamTelegraphMesh.visible = visible;
    if (!visible) return;
    this.slamTelegraphMesh.position.set(center.x, 0.032, center.z);
    this.slamTelegraphMesh.scale.set(radius * 2, 1, radius * 2);
    this.slamTelegraphMat.uniforms.uProgress.value = THREE5.MathUtils.clamp(progress, 0, 1);
  }
  /** Trigger ground slam shockwave burst */
  triggerShockwave(center) {
    this.shockwaveAge = 0;
    this.shockwaveMesh.visible = true;
    this.shockwaveMesh.position.set(center.x, 0.06, center.z);
    this.shockwaveMesh.scale.set(0.5, 1, 0.5);
    this.shockwaveMat.opacity = 0.72;
  }
  /** Advance all active VFX pools */
  update(dt) {
    let anyChanged = false;
    for (let i = 0; i < this.maxSparks; i++) {
      const p = this.sparks[i];
      if (!p.active) continue;
      anyChanged = true;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        this.dummy.position.set(0, -100, 0);
        this.dummy.scale.set(1e-3, 1e-3, 1e-3);
        this.dummy.updateMatrix();
        this.sparkMesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      p.vel.y -= 17.5 * dt;
      p.pos.addScaledVector(p.vel, dt);
      if (p.pos.y < 0.03) {
        p.pos.y = 0.03;
        p.vel.y *= -0.35;
        p.vel.x *= 0.7;
        p.vel.z *= 0.7;
      }
      const remain = 1 - p.age / p.life;
      this.dummy.position.copy(p.pos);
      this.dummy.lookAt(
        p.pos.x + p.vel.x,
        p.pos.y + p.vel.y,
        p.pos.z + p.vel.z
      );
      this.dummy.scale.set(p.scale * remain, p.scale * remain, p.scale * (0.5 + remain * 0.85));
      this.dummy.updateMatrix();
      this.sparkMesh.setMatrixAt(i, this.dummy.matrix);
    }
    if (anyChanged) {
      this.sparkMesh.instanceMatrix.needsUpdate = true;
    }
    if (this.parryFlashAge < this.parryFlashLife) {
      this.parryFlashAge += dt;
      const t = this.parryFlashAge / this.parryFlashLife;
      const s = 0.85 + t * 0.45;
      this.parryFlashGroup.scale.setScalar(s);
      this.parryFlashCoreMat.opacity = Math.max(0, 1 - t * 1.15);
      this.parryFlashRayMat.opacity = Math.max(0, (1 - t) * 0.95);
      if (t >= 1) this.parryFlashGroup.visible = false;
    }
    if (this.slashArcAge < this.slashArcLife) {
      this.slashArcAge += dt;
      const t = this.slashArcAge / this.slashArcLife;
      this.slashArcMat.opacity = Math.max(0, (1 - t) * 0.58);
      const s = 0.92 + t * 0.28;
      this.slashArcMesh.scale.set(s, s, s);
      if (t >= 1) this.slashArcMesh.visible = false;
    }
    if (this.shockwaveAge < this.shockwaveLife) {
      this.shockwaveAge += dt;
      const t = this.shockwaveAge / this.shockwaveLife;
      const s = 1 + t * 6;
      this.shockwaveMesh.scale.set(s, 1, s);
      this.shockwaveMat.opacity = Math.max(0, (1 - t) * 0.72);
      if (t >= 1) this.shockwaveMesh.visible = false;
    }
  }
};

// src/main.ts
async function main() {
  const canvas = document.getElementById("game-canvas");
  const renderer = new THREE6.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  const maxDpr = 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE6.SRGBColorSpace;
  renderer.toneMapping = THREE6.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE6.PCFShadowMap;
  const scene = new THREE6.Scene();
  const camera = new THREE6.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.15, 200);
  const effDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const rtW = Math.max(1, Math.floor(window.innerWidth * effDpr));
  const rtH = Math.max(1, Math.floor(window.innerHeight * effDpr));
  const msaaTarget = new THREE6.WebGLRenderTarget(rtW, rtH, {
    type: THREE6.HalfFloatType,
    samples: renderer.capabilities.isWebGL2 ? 4 : 0
  });
  const composer = new EffectComposer(renderer, msaaTarget);
  composer.setPixelRatio(effDpr);
  composer.setSize(window.innerWidth, window.innerHeight);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE6.Vector2(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5))),
    0.14,
    // Restrained selective bloom
    0.28,
    // Tight radius
    1.18
    // Only true bright sparks/glints bloom
  );
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);
  const hemiLight = new THREE6.HemisphereLight("#e6f1ee", "#3d5141", 2.05);
  scene.add(hemiLight);
  const keyLight = new THREE6.DirectionalLight("#f4f9f7", 2.45);
  keyLight.position.set(11, 22, 13);
  keyLight.castShadow = true;
  const shadowRes = window.matchMedia("(pointer: coarse)").matches ? 1024 : 2048;
  keyLight.shadow.mapSize.set(shadowRes, shadowRes);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 52;
  keyLight.shadow.camera.left = -16;
  keyLight.shadow.camera.right = 16;
  keyLight.shadow.camera.top = 16;
  keyLight.shadow.camera.bottom = -16;
  keyLight.shadow.bias = -5e-4;
  scene.add(keyLight);
  const fillLight = new THREE6.DirectionalLight("#b9d4ce", 0.92);
  fillLight.position.set(-10, 6, 14);
  fillLight.castShadow = false;
  scene.add(fillLight);
  const rimLight = new THREE6.DirectionalLight("#d4ebe4", 1.28);
  rimLight.position.set(-12, 12, -12);
  rimLight.castShadow = false;
  scene.add(rimLight);
  const pmrem = new THREE6.PMREMGenerator(renderer);
  const envScene = new THREE6.Scene();
  envScene.background = new THREE6.Color("#8ea5a0");
  const envSky = new THREE6.Mesh(
    new THREE6.SphereGeometry(12, 16, 12),
    new THREE6.MeshBasicMaterial({ color: "#dbeae6", side: THREE6.BackSide })
  );
  envSky.position.y = 4;
  envScene.add(envSky);
  const envFoliage = new THREE6.Mesh(
    new THREE6.CylinderGeometry(11, 11, 6, 16, 1, true),
    new THREE6.MeshBasicMaterial({ color: "#38523d", side: THREE6.BackSide })
  );
  envFoliage.position.y = -1;
  envScene.add(envFoliage);
  scene.environment = pmrem.fromScene(envScene, 0.06).texture;
  scene.environmentIntensity = 0.84;
  pmrem.dispose();
  const gltfLoader = new GLTFLoader();
  const texLoader = new THREE6.TextureLoader();
  const audio = new GameAudio();
  const playerRig = new SwordswomanRig();
  const bossRig = new GuardianLionRig();
  const vfx = new CombatVfx(scene);
  const [env] = await Promise.all([
    buildEnvironment(scene, gltfLoader, texLoader),
    playerRig.load(gltfLoader, scene),
    bossRig.load(gltfLoader, scene),
    audio.preload()
  ]);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const applyAniso = (mat) => {
    const mats = Array.isArray(mat) ? mat : [mat];
    for (const m of mats) {
      const std = m;
      for (const tex of [std.map, std.normalMap, std.roughnessMap, std.metalnessMap, std.emissiveMap]) {
        if (tex) {
          tex.anisotropy = maxAniso;
          tex.needsUpdate = true;
        }
      }
    }
  };
  scene.traverse((obj) => {
    if (obj instanceof THREE6.Mesh && obj.material) applyAniso(obj.material);
  });
  const combat = new CombatSimulation(playerRig, bossRig, vfx, audio);
  let cameraYaw = 0;
  let cameraPitch = 0;
  let manualOrbitOffset = 0;
  let cameraShake = 0;
  let cameraFovKick = 0;
  const camPos = new THREE6.Vector3(1.15, 1.32, 6.6);
  const camLook = new THREE6.Vector3(0.35, 1.3, -0.4);
  const tmpTargetPos = new THREE6.Vector3();
  const tmpTargetLook = new THREE6.Vector3();
  const tmpMid = new THREE6.Vector3();
  const tmpProj = new THREE6.Vector3();
  let hitStopUntilMs = 0;
  let paused = false;
  let userPaused = false;
  const hud = new HudController({
    onStart: () => startGame(),
    onRestart: () => restartGame(),
    onTogglePause: () => togglePauseMenu(),
    onToggleMute: () => audio.toggleMute()
  });
  hud.setMutedLabel(audio.isMuted());
  function enableTouchGamepad(active) {
    if (!active) {
      setTouchControls(null);
      return;
    }
    setTouchControls({
      dpad: "wasd",
      a: { label: "\u6325\u5251", key: "KeyJ" },
      b: { label: "\u5F39\u53CD", key: "KeyK" },
      x: { label: "\u95EA\u907F", key: "Space" },
      look: (dx, dy) => {
        manualOrbitOffset = THREE6.MathUtils.clamp(manualOrbitOffset - dx * 5e-3, -0.55, 0.55);
        cameraPitch = THREE6.MathUtils.clamp(cameraPitch + dy * 3e-3, -0.18, 0.25);
      }
    });
  }
  function setUserPaused(next) {
    if (combat.screen !== "playing") {
      userPaused = false;
      hud.setPaused(false);
      return;
    }
    userPaused = next;
    paused = next;
    hud.setPaused(next);
    enableTouchGamepad(!next);
  }
  function togglePauseMenu() {
    if (combat.screen !== "playing") return;
    setUserPaused(!userPaused);
  }
  function startGame() {
    void audio.unlockAndStartAmbience();
    manualOrbitOffset = 0;
    cameraPitch = 0;
    userPaused = false;
    paused = false;
    hud.setPaused(false);
    combat.resetAndStart();
    updateCamera(1, simTime);
    enableTouchGamepad(true);
    canvas.focus?.();
  }
  function restartGame() {
    void audio.unlockAndStartAmbience();
    manualOrbitOffset = 0;
    cameraPitch = 0;
    userPaused = false;
    paused = false;
    hud.setPaused(false);
    combat.resetAndStart();
    updateCamera(1, simTime);
    enableTouchGamepad(true);
  }
  function projectToScreen(worldPos) {
    tmpProj.copy(worldPos).project(camera);
    return {
      x: (tmpProj.x * 0.5 + 0.5) * window.innerWidth,
      y: (-tmpProj.y * 0.5 + 0.5) * window.innerHeight
    };
  }
  combat.events.on("hudUpdate", (snap) => hud.sync(snap));
  combat.events.on("callout", ({ text, danger, duration, worldPos }) => {
    const anchor = worldPos ?? tmpMid.lerpVectors(combat.playerPos, combat.bossPos, 0.55).setY(1.8);
    const pt = projectToScreen(anchor);
    hud.showActionCue(text, pt.x, pt.y - 24, danger, duration);
  });
  combat.events.on("hitStop", ({ durationMs, shake, fovKick }) => {
    hitStopUntilMs = Math.max(hitStopUntilMs, performance.now() + durationMs);
    cameraShake = Math.max(cameraShake, shake);
    if (fovKick) cameraFovKick = fovKick;
  });
  combat.events.on("sparks", ({ pos, kind, count }) => {
    vfx.emitSparks(pos, kind, count);
  });
  combat.events.on("parrySpark", ({ pos }) => {
    vfx.triggerParrySpark(pos, camera);
  });
  combat.events.on("slashArc", ({ pos, yaw, comboStep }) => {
    vfx.triggerSlashArc(pos, yaw, comboStep);
  });
  combat.events.on("gameOver", ({ outcome, elapsed, parries, staggers }) => {
    userPaused = false;
    hud.setPaused(false);
    enableTouchGamepad(false);
    hud.showEndScreen(outcome, elapsed, parries, staggers);
  });
  const keys = /* @__PURE__ */ new Set();
  const queuedInput = {
    moveX: 0,
    moveZ: 0,
    slashQueued: false,
    parryQueued: false,
    dodgeQueued: false,
    lookDeltaX: 0,
    lookDeltaY: 0
  };
  window.addEventListener("keydown", (e) => {
    keys.add(e.code);
    if (combat.screen === "playing") {
      if (e.code === "Escape") {
        e.preventDefault();
        togglePauseMenu();
        return;
      }
      if (e.code === "KeyR") {
        restartGame();
        return;
      }
      if (userPaused) return;
      if (e.code === "Space") {
        e.preventDefault();
        queuedInput.dodgeQueued = true;
      } else if (e.code === "KeyJ") {
        queuedInput.slashQueued = true;
      } else if (e.code === "KeyK" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
        queuedInput.parryQueued = true;
      }
    } else if (combat.screen === "gameover" && (e.code === "KeyR" || e.code === "Enter" || e.code === "Space")) {
      e.preventDefault();
      restartGame();
    }
  });
  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
  });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("mousedown", (e) => {
    if (combat.screen !== "playing" || userPaused) return;
    void audio.unlockAndStartAmbience();
    if (e.button === 0) {
      queuedInput.slashQueued = true;
    } else if (e.button === 2) {
      queuedInput.parryQueued = true;
    }
  });
  let lastMouseX = null;
  window.addEventListener("mousemove", (e) => {
    if (combat.screen !== "playing" || userPaused) {
      lastMouseX = null;
      return;
    }
    if (document.pointerLockElement === canvas) {
      manualOrbitOffset = THREE6.MathUtils.clamp(manualOrbitOffset - e.movementX * 24e-4, -0.55, 0.55);
    } else if (lastMouseX !== null) {
      const dx = e.clientX - lastMouseX;
      manualOrbitOffset = THREE6.MathUtils.clamp(manualOrbitOffset - dx * 1e-3, -0.55, 0.55);
    }
    lastMouseX = e.clientX;
  });
  let prevGpSlash = false;
  let prevGpParry = false;
  let prevGpDodge = false;
  function sampleInput(dt) {
    let moveX = 0;
    let moveZ = 0;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) moveX -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) moveX += 1;
    if (keys.has("KeyW") || keys.has("ArrowUp")) moveZ += 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) moveZ -= 1;
    const pads = navigator.getGamepads?.();
    const gp = pads ? Array.from(pads).find((p) => p && p.connected) : null;
    if (gp) {
      if (Math.abs(gp.axes[0] ?? 0) > 0.18) moveX += gp.axes[0];
      if (Math.abs(gp.axes[1] ?? 0) > 0.18) moveZ -= gp.axes[1];
      if (Math.abs(gp.axes[2] ?? 0) > 0.18) {
        manualOrbitOffset = THREE6.MathUtils.clamp(manualOrbitOffset - gp.axes[2] * dt * 1.5, -0.55, 0.55);
      }
      const gpSlash = Boolean(gp.buttons[2]?.pressed || gp.buttons[5]?.pressed);
      const gpParry = Boolean(gp.buttons[4]?.pressed || gp.buttons[1]?.pressed);
      const gpDodge = Boolean(gp.buttons[0]?.pressed);
      if (gpSlash && !prevGpSlash) queuedInput.slashQueued = true;
      if (gpParry && !prevGpParry) queuedInput.parryQueued = true;
      if (gpDodge && !prevGpDodge) queuedInput.dodgeQueued = true;
      prevGpSlash = gpSlash;
      prevGpParry = gpParry;
      prevGpDodge = gpDodge;
    }
    const snap = {
      moveX: THREE6.MathUtils.clamp(moveX, -1, 1),
      moveZ: THREE6.MathUtils.clamp(moveZ, -1, 1),
      slashQueued: queuedInput.slashQueued,
      parryQueued: queuedInput.parryQueued,
      dodgeQueued: queuedInput.dodgeQueued,
      lookDeltaX: queuedInput.lookDeltaX,
      lookDeltaY: queuedInput.lookDeltaY
    };
    queuedInput.slashQueued = false;
    queuedInput.parryQueued = false;
    queuedInput.dodgeQueued = false;
    queuedInput.lookDeltaX = 0;
    queuedInput.lookDeltaY = 0;
    return snap;
  }
  function updateCamera(dt, time) {
    const isPortrait = camera.aspect < 0.85;
    if (combat.screen === "title") {
      const sway = Math.sin(time * 0.35) * 0.22;
      const dist2 = isPortrait ? 5.2 : 3.35;
      const rightOff = isPortrait ? 0.65 : 1.52 + sway;
      tmpTargetPos.set(
        combat.playerPos.x + rightOff,
        isPortrait ? 1.72 : 1.26,
        combat.playerPos.z + dist2
      );
      tmpTargetLook.set(
        combat.bossPos.x - (isPortrait ? 0.05 : 0.32),
        isPortrait ? 1.38 : 1.36,
        combat.bossPos.z + 0.5
      );
      camPos.lerp(tmpTargetPos, dt >= 0.5 ? 1 : 1 - Math.exp(-3.5 * dt));
      camLook.lerp(tmpTargetLook, dt >= 0.5 ? 1 : 1 - Math.exp(-3.5 * dt));
      camera.position.copy(camPos);
      camera.lookAt(camLook);
      return;
    }
    const toBossX = combat.bossPos.x - combat.playerPos.x;
    const toBossZ = combat.bossPos.z - combat.playerPos.z;
    const fighterDist = Math.hypot(toBossX, toBossZ);
    const bossYaw = Math.atan2(-toBossX, -toBossZ);
    manualOrbitOffset *= Math.exp(-1.35 * dt);
    const desiredYaw = bossYaw + manualOrbitOffset;
    const diff = Math.atan2(Math.sin(desiredYaw - cameraYaw), Math.cos(desiredYaw - cameraYaw));
    cameraYaw += diff * (1 - Math.exp(-6.5 * dt));
    const backX = Math.sin(cameraYaw);
    const backZ = Math.cos(cameraYaw);
    const rightX = Math.cos(cameraYaw);
    const rightZ = -Math.sin(cameraYaw);
    const dist = isPortrait ? THREE6.MathUtils.clamp(4.6 + fighterDist * 0.14, 4.8, 6.1) : THREE6.MathUtils.clamp(2.7 + fighterDist * 0.14, 3.05, 4.15);
    const height = (isPortrait ? 1.62 : 1.24) + Math.sin(cameraPitch) * 0.65;
    const rightOffset = isPortrait ? 0.92 : 1.44;
    tmpTargetPos.set(
      combat.playerPos.x + backX * dist + rightX * rightOffset,
      combat.playerPos.y + height,
      combat.playerPos.z + backZ * dist + rightZ * rightOffset
    );
    const camR = Math.hypot(tmpTargetPos.x, tmpTargetPos.z);
    if (camR > 13.4) {
      tmpTargetPos.x *= 13.4 / camR;
      tmpTargetPos.z *= 13.4 / camR;
    }
    const bossWeight = THREE6.MathUtils.clamp(0.58 + (5 - fighterDist) * 0.025, 0.52, 0.68);
    tmpMid.lerpVectors(combat.playerPos, combat.bossPos, bossWeight);
    const lookRightOffset = isPortrait ? -0.24 : -0.46;
    tmpTargetLook.set(
      tmpMid.x + rightX * lookRightOffset,
      isPortrait ? 1.3 : 1.26,
      tmpMid.z + rightZ * lookRightOffset
    );
    const posLerp = dt >= 0.5 ? 1 : 1 - Math.exp(-9 * dt);
    const lookLerp = dt >= 0.5 ? 1 : 1 - Math.exp(-10.5 * dt);
    camPos.lerp(tmpTargetPos, posLerp);
    camLook.lerp(tmpTargetLook, lookLerp);
    cameraShake = Math.max(0, cameraShake - dt * 2.4);
    cameraFovKick *= Math.exp(-10 * dt);
    const targetFov = (isPortrait ? 54 : 45) + cameraFovKick;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
    const shakeMag = cameraShake * 0.24;
    camera.position.set(
      camPos.x + (Math.random() - 0.5) * shakeMag,
      camPos.y + (Math.random() - 0.5) * shakeMag,
      camPos.z + (Math.random() - 0.5) * shakeMag
    );
    camera.lookAt(camLook);
  }
  function handleResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    bloomPass.resolution.set(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
  }
  window.addEventListener("resize", handleResize);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    paused = true;
  });
  canvas.addEventListener("webglcontextrestored", () => {
    paused = userPaused;
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      paused = true;
      audio.suspend();
    } else {
      paused = userPaused;
      audio.resume();
    }
  });
  let simTime = 0;
  function syncWindowState() {
    if (!window.game) return;
    const s = window.game.state;
    s.screen = combat.screen;
    s.outcome = combat.outcome;
    s.score = Math.round(
      combat.getHudSnapshot().bossMaxHp - combat.bossHp + combat.totalParries * 50
    );
    s.lives = combat.playerHp > 0 ? 1 : 0;
    s.player.x = Number(combat.playerPos.x.toFixed(2));
    s.player.y = Number(combat.playerPos.y.toFixed(2));
    s.player.z = Number(combat.playerPos.z.toFixed(2));
    s.player.hp = Math.round(combat.playerHp);
    s.player.action = combat.playerAction;
    s.boss.x = Number(combat.bossPos.x.toFixed(2));
    s.boss.y = Number(combat.bossPos.y.toFixed(2));
    s.boss.z = Number(combat.bossPos.z.toFixed(2));
    s.boss.hp = Math.round(combat.bossHp);
    s.boss.maxHp = combat.getHudSnapshot().bossMaxHp;
    s.boss.state = combat.bossState;
    s.boss.phase2 = combat.bossPhase2;
    s.boss.parryCount = combat.parryCount;
  }
  window.game = {
    state: {
      screen: combat.screen,
      outcome: combat.outcome,
      score: 0,
      lives: 1,
      player: { x: 0, y: 0, z: 4.6, hp: 100, action: "idle" },
      boss: {
        x: 0,
        y: 0,
        z: -1.8,
        hp: 360,
        maxHp: 360,
        state: "idle",
        phase2: false,
        parryCount: 0
      }
    },
    sim(seconds) {
      const fixed = 1 / 60;
      const steps = Math.max(1, Math.round(seconds / fixed));
      for (let i = 0; i < steps; i++) {
        simTime += fixed;
        const inp = sampleInput(fixed);
        combat.step(fixed, simTime, inp, cameraYaw, camera);
        vfx.update(fixed);
        hud.tick(fixed);
        updateCamera(fixed, simTime);
      }
      syncWindowState();
    },
    start: () => startGame(),
    restart: () => restartGame(),
    pause: () => setUserPaused(true),
    resume: () => setUserPaused(false),
    debugTrigger: (cmd) => {
      combat.debugTrigger(cmd);
      syncWindowState();
    }
  };
  updateCamera(1, 0);
  hud.sync(combat.getHudSnapshot());
  syncWindowState();
  await warmupShaders({
    renderer,
    scene,
    camera,
    composer,
    textures: env.textures
  });
  hud.setReady();
  const timer = new THREE6.Timer();
  const FIXED_DT = 1 / 60;
  let accumulator = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    timer.update(now);
    const rawDt = Math.min(timer.getDelta(), 0.05);
    if (paused) return;
    const inHitStop = performance.now() < hitStopUntilMs;
    const simDt = inHitStop ? rawDt * 0.08 : rawDt;
    accumulator += simDt;
    while (accumulator >= FIXED_DT) {
      simTime += FIXED_DT;
      const inp = sampleInput(FIXED_DT);
      combat.step(FIXED_DT, simTime, inp, cameraYaw, camera);
      accumulator -= FIXED_DT;
    }
    env.update(simTime, rawDt, combat.playerPos);
    vfx.update(inHitStop ? rawDt * 0.25 : rawDt);
    hud.tick(rawDt);
    updateCamera(rawDt, simTime);
    syncWindowState();
    composer.render();
  }
  requestAnimationFrame(frame);
}
main().catch((err) => {
  console.error("Bamboo Sea Sword Trial failed to initialize:", err);
});
