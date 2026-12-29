/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
import { SwingReader, measure, FrameMotion } from './motion.mjs';
export class Camera {
  constructor(video, onFrame, onError) {
    this.video = video;
    this.onFrame = onFrame;
    this.onError = onError;
    this.reader = new SwingReader();
    this.hand = 1;
    this.id = 0;
    this.active = false;
  }
  stop() {
    var _this$stream, _this$worker;
    this.id++;
    this.reader.reset();
    this.active = false;
    this.busy = false;
    (_this$stream = this.stream) === null || _this$stream === void 0 || _this$stream.getTracks().forEach(t => t.stop());
    this.stream = null;
    this.video.srcObject = null;
    (_this$worker = this.worker) === null || _this$worker === void 0 || _this$worker.terminate();
    this.worker = null;
    this.simple = false;
    this.flow = null;
    this.surface = null;
    clearTimeout(this.loop);
    clearTimeout(this.timeout);
  }
  suspend(hold) {
    var _this$stream2;
    this.reader.reset();
    (_this$stream2 = this.stream) === null || _this$stream2 === void 0 || _this$stream2.getVideoTracks().forEach(t => {
      t.enabled = !hold;
    });
    if (!hold) this.frameAt = performance.now();
  }
  useSimple() {
    var _this$stream3, _this$worker2;
    if (!((_this$stream3 = this.stream) !== null && _this$stream3 !== void 0 && _this$stream3.active) || this.video.readyState < 2) return false;
    this.id++;
    clearTimeout(this.timeout);
    clearTimeout(this.loop);
    (_this$worker2 = this.worker) === null || _this$worker2 === void 0 || _this$worker2.terminate();
    this.worker = null;
    this.busy = false;
    this.flow = new FrameMotion();
    const canvas = document.createElement('canvas');
    canvas.width = this.flow.w;
    canvas.height = this.flow.h;
    this.surface = canvas.getContext('2d', {
      willReadFrequently: true
    });
    this.simple = this.active = true;
    this.previousFrame = -1;
    this.latency = 0;
    const session = this.id;
    this.stream.getVideoTracks()[0].onended = () => {
      if (session === this.id) this.onError('摄像头已断开，请重新连接。');
    };
    this.capture(this.id);
    return true;
  }
  async start(simple = false) {
    var _navigator$mediaDevic;
    this.stop();
    const id = this.id;
    const fail = message => {
      if (id !== this.id) return;
      this.stop();
      this.onError(message);
    };
    if (!((_navigator$mediaDevic = navigator.mediaDevices) !== null && _navigator$mediaDevic !== void 0 && _navigator$mediaDevic.getUserMedia)) return fail('请使用游戏启动器，在本机浏览器中打开游戏。');
    try {
      var _globalThis$rallyVisi;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: 'user',
          width: {
            ideal: 640
          },
          height: {
            ideal: 480
          },
          frameRate: {
            ideal: 30
          }
        }
      });
      if (id !== this.id) {
        stream.getTracks().forEach(t => t.stop());
        return;
      }
      this.stream = stream;
      this.video.srcObject = stream;
      if (document.hidden) this.suspend(true);
      stream.getVideoTracks()[0].onended = () => fail('摄像头已断开，请重新连接。');
      await this.video.play();
      if (id !== this.id) return;
      if ((simple || typeof createImageBitmap !== 'function') && this.useSimple()) return;
      this.timeout = setTimeout(() => fail('姿态模型加载超时，请重新连接。'), 20000);
      const assets = (_globalThis$rallyVisi = globalThis.rallyVision) === null || _globalThis$rallyVisi === void 0 ? void 0 : _globalThis$rallyVisi.call(globalThis);
      const worker = this.worker = new Worker((assets === null || assets === void 0 ? void 0 : assets.worker) || 'src/pose-worker.js');
      worker.onerror = () => fail('动作识别启动失败，请使用较新版本的 Edge 或 Chrome。');
      worker.onmessage = ({
        data
      }) => {
        if (id !== this.id) return;
        if (data.error) {
          console.error(data.error);
          fail('姿态识别暂时不可用，请重试。');
          return;
        }
        if (data.ready) {
          clearTimeout(this.timeout);
          this.active = true;
          this.latency = 0;
          this.fps = 0;
          this.frameAt = performance.now();
          this.previousFrame = -1;
          this.capture(id);
          return;
        }
        this.busy = false;
        if (document.hidden) return;
        const now = performance.now();
        this.latency = this.latency * .8 + (now - data.stamp) * .2;
        this.fps = .85 * this.fps + .15 * (1000 / Math.max(now - this.frameAt, 16));
        this.frameAt = now;
        const aspect = this.video.videoWidth / this.video.videoHeight;
        const a = measure(data.lm, this.hand, aspect),
          other = measure(data.lm, -this.hand, aspect);
        const swing = this.reader.read(a, data.stamp, this.compact);
        this.onFrame({
          lm: data.lm,
          a,
          other,
          swing,
          stamp: data.stamp,
          now
        });
      };
      worker.postMessage({
        init: true,
        assets
      });
    } catch (e) {
      fail({
        NotAllowedError: '未获得摄像头权限。请在地址栏的站点设置中允许访问后重试。',
        NotFoundError: '没有找到摄像头，请连接设备后重试。',
        NotReadableError: '无法读取摄像头，请关闭占用它的程序后重试。'
      }[e.name] || '摄像头初始化失败，请重新连接。');
    }
  }
  async capture(id) {
    if (id !== this.id) return;
    this.loop = setTimeout(() => this.capture(id), 16);
    const v = this.video;
    if (document.hidden || this.busy || v.readyState < 2 || this.previousFrame === v.currentTime) return;
    this.previousFrame = v.currentTime;
    this.busy = true;
    const stamp = performance.now();
    try {
      if (this.simple) {
        const {
          w,
          h
        } = this.flow;
        this.surface.drawImage(v, 0, 0, w, h);
        const swing = this.flow.read(this.surface.getImageData(0, 0, w, h).data, stamp, this.compact);
        this.busy = false;
        this.onFrame({
          simple: true,
          swing,
          activity: this.flow.activity,
          now: stamp
        });
        return;
      }
      const frame = await createImageBitmap(v);
      if (id !== this.id) {
        frame.close();
        return;
      }
      if (document.hidden) {
        frame.close();
        this.busy = false;
        return;
      }
      this.worker.postMessage({
        frame,
        stamp
      }, [frame]);
    } catch (_unused) {
      if (id === this.id) this.busy = false;
    }
  }
}
