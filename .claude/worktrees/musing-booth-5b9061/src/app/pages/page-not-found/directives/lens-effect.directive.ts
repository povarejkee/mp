import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  OnDestroy,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { TRect } from '@pages/page-not-found/types';

@Directive({
  selector: 'canvas[ngLensEffect]',
  standalone: true,
  host: {
    '(window:resize)': 'resize()',
    '(window:mousemove)': 'onMouseMove($event)',
    '(window:mousedown)': 'onMouseDown($event)',
    '(window:mouseup)': 'onMouseUp($event)',
    '(window:contextmenu)': '$event.preventDefault()',
    '[style.cursor]': "isHovered ? 'pointer' : 'none'",
  },
})
export class LensEffectDirective implements AfterViewInit, OnDestroy {
  public clickButton: OutputEmitterRef<void> = output();

  private canvas: HTMLCanvasElement = inject(ElementRef).nativeElement;
  private ctx!: CanvasRenderingContext2D;
  private offscreenCanvas!: HTMLCanvasElement;
  private offscreenCtx!: CanvasRenderingContext2D;
  private lensCanvas!: HTMLCanvasElement;
  private lensCtx!: CanvasRenderingContext2D;

  private mouseX: number = 0;
  private mouseY: number = 0;
  private targetX: number = 0;
  private targetY: number = 0;

  public width: number = 0;
  public height: number = 0;

  private lensRadius: number = 68;
  private targetLensRadius: number = 68;
  private animationId: number = 0;
  public isHovered: boolean = false;

  private logoPath1: Path2D = new Path2D(
    'M4.46355 26.2616C3.46076 24.6231 4.6399 22.519 6.5609 22.519H17.3912C18.2371 22.519 19.0237 22.9539 19.4736 23.6703L25.9528 33.9881C26.4491 34.7784 26.4553 35.7813 25.9689 36.5776L19.5044 47.1611C19.0577 47.8923 18.2627 48.3383 17.4059 48.3383H6.509C4.59918 48.3383 3.41837 46.2561 4.39868 44.6171L9.21942 36.5571C9.68891 35.7721 9.68391 34.7914 9.20645 34.0113L4.46355 26.2616Z',
  );
  private logoPath2: Path2D = new Path2D(
    'M15.4161 8.25572C14.3853 6.61822 15.5622 4.48682 17.4971 4.48682L30.7398 4.48682C31.5866 4.48682 32.3738 4.92251 32.8234 5.64004L50.5477 33.9235C51.0465 34.7193 51.0483 35.7298 50.5525 36.5274L44.0119 47.0491C43.053 48.5917 40.8101 48.598 39.8425 47.0609L15.4161 8.25572Z',
  );

  ngAfterViewInit(): void {
    this.initCanvas();
    this.render();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
  }

  private initCanvas(): void {
    this.ctx = this.canvas.getContext('2d')!;

    this.offscreenCanvas = document.createElement('canvas');
    this.offscreenCtx = this.offscreenCanvas.getContext('2d', { willReadFrequently: true })!;

    this.lensCanvas = document.createElement('canvas');
    this.lensCtx = this.lensCanvas.getContext('2d', { willReadFrequently: true })!;

    this.resize();
    this.mouseX = this.width / 2;
    this.mouseY = this.height / 2;
    this.targetX = this.mouseX;
    this.targetY = this.mouseY;

    this.checkHover(this.mouseX, this.mouseY);
  }

  protected resize(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    // Set CSS dimensions directly on the element
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    const dpr: number = window.devicePixelRatio || 1;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.scale(dpr, dpr);

    this.offscreenCanvas.width = this.width * dpr;
    this.offscreenCanvas.height = this.height * dpr;
    this.offscreenCtx.scale(dpr, dpr);

    this.lensCanvas.width = this.width * dpr;
    this.lensCanvas.height = this.height * dpr;
  }

  protected onMouseMove(event: MouseEvent): void {
    this.targetX = event.clientX;
    this.targetY = event.clientY;

    this.checkHover(event.clientX, event.clientY);
  }

  private getButtonRect(): TRect {
    const centerX: number = this.width / 2;
    const centerY: number = this.height / 2;
    const btnWidth: number = 390;
    const btnHeight: number = 59;
    const btnX: number = centerX - btnWidth / 2;
    const btnY: number = centerY + 138;

    return { x: btnX, y: btnY, width: btnWidth, height: btnHeight };
  }

  private checkHover(x: number, y: number): void {
    const rect: TRect = this.getButtonRect();
    this.isHovered =
      x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
  }

  protected onMouseDown(event: MouseEvent): void {
    if (event.button === 0 || event.button === 2) {
      this.targetLensRadius = 156;

      if (event.button === 0 && this.isHovered) {
        this.clickButton.emit();
      }
    }
  }

  protected onMouseUp(event: MouseEvent): void {
    if (event.button === 0 || event.button === 2) {
      this.targetLensRadius = 68;
    }
  }

  private drawDesign(ctx: CanvasRenderingContext2D, isMagnified: boolean = false): void {
    const centerX: number = this.width / 2;
    const centerY: number = this.height / 2;

    if (!isMagnified) {
      ctx.fillStyle = '#f9f9f9';
      ctx.fillRect(0, 0, this.width, this.height);
    }

    const cardWidth: number = 576;
    const cardHeight: number = 500;
    const cardX: number = centerX - cardWidth / 2;
    const cardY: number = centerY - cardHeight / 2;

    ctx.fillStyle = '#ffffff';
    this.roundRect(ctx, cardX, cardY, cardWidth, cardHeight, 24);
    ctx.fill();

    ctx.save();
    ctx.translate(centerX - 27, centerY - 180);
    ctx.fillStyle = isMagnified ? '#188C79' : '#272727';
    ctx.fill(this.logoPath1);
    ctx.fill(this.logoPath2);
    ctx.restore();

    ctx.fillStyle = isMagnified ? '#188C79' : '#272727';
    ctx.font = '600 160px "Geist", sans-serif';
    ctx.letterSpacing = '0px';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('404', centerX, centerY - 10);

    ctx.font = '400 19px "Inter", sans-serif';
    ctx.letterSpacing = '-0.57px';
    ctx.fillText('Oops, this page couldn’t be found', centerX, centerY + 85);

    const rect: TRect = this.getButtonRect();

    ctx.fillStyle = this.isHovered ? '#20a38d' : '#188C79';
    this.roundRect(ctx, rect.x, rect.y, rect.width, rect.height, 16);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '600 19px "Inter", sans-serif';
    ctx.letterSpacing = '-0.57px';
    ctx.fillText('Go to main page', centerX, rect.y + rect.height / 2 + 2);
  }

  private render(): void {
    if (this.width === 0 || this.height === 0) {
      this.resize();

      if (this.width > 0 && this.height > 0) {
        this.mouseX = this.width / 2;
        this.mouseY = this.height / 2;
        this.targetX = this.mouseX;
        this.targetY = this.mouseY;
        this.checkHover(this.mouseX, this.mouseY);
      }
    }

    this.animationId = requestAnimationFrame(() => this.render());

    this.mouseX += (this.targetX - this.mouseX) * 0.15;
    this.mouseY += (this.targetY - this.mouseY) * 0.15;
    this.lensRadius += (this.targetLensRadius - this.lensRadius) * 0.05;

    this.ctx.clearRect(0, 0, this.width, this.height);

    this.offscreenCtx.save();
    this.offscreenCtx.setTransform(1, 0, 0, 1, 0, 0);
    this.offscreenCtx.clearRect(0, 0, this.offscreenCanvas.width, this.offscreenCanvas.height);
    const dpr: number = window.devicePixelRatio || 1;
    this.offscreenCtx.scale(dpr, dpr);
    this.drawDesign(this.offscreenCtx, false);
    this.offscreenCtx.restore();

    this.ctx.drawImage(this.offscreenCanvas, 0, 0, this.width, this.height);

    this.offscreenCtx.save();
    this.offscreenCtx.setTransform(1, 0, 0, 1, 0, 0);
    this.offscreenCtx.clearRect(0, 0, this.offscreenCanvas.width, this.offscreenCanvas.height);
    this.offscreenCtx.scale(dpr, dpr);
    this.drawDesign(this.offscreenCtx, true);
    this.offscreenCtx.restore();

    if (this.lensRadius > 0) {
      this.applyGlassEffect(this.mouseX, this.mouseY, this.lensRadius);
    }

    this.drawLensOverlays(this.mouseX, this.mouseY, this.lensRadius);
  }

  private applyGlassEffect(centerX: number, centerY: number, radius: number): void {
    const dpr: number = window.devicePixelRatio || 1;
    const cx: number = Math.floor(centerX * dpr);
    const cy: number = Math.floor(centerY * dpr);
    const r: number = Math.floor(radius * dpr);
    const size: number = r * 2;
    const x1: number = cx - r;
    const y1: number = cy - r;

    if (
      size <= 0 ||
      x1 < 0 ||
      y1 < 0 ||
      x1 + size > this.offscreenCanvas.width ||
      y1 + size > this.offscreenCanvas.height
    ) {
      return;
    }

    const sourceData: ImageDataArray = this.offscreenCtx.getImageData(x1, y1, size, size).data;
    const outputImageData: ImageData = this.ctx.createImageData(size, size);
    const out: ImageDataArray = outputImageData.data;

    const k: number = 0.45;
    const aberration: number = 3.5 * dpr;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx: number = x - r;
        const dy: number = y - r;
        const distSq: number = dx * dx + dy * dy;
        const rSq: number = r * r;

        if (distSq < rSq) {
          const dist: number = Math.sqrt(distSq);
          const normDist: number = dist / r;

          const hWeight: number = Math.pow(Math.abs(dx) / r, 0.8);
          const distortion: number = 1.0 - k * Math.pow(normDist, 4) * hWeight;
          const activeAberration: number = aberration * hWeight;

          const sample = (scaleK: number, channel: number): number => {
            const sx: number = r + dx * scaleK;
            const sy: number = r + dy * (1.0 + (scaleK - 1.0) * 0.3);

            if (sx >= 0 && sx < size - 1 && sy >= 0 && sy < size - 1) {
              const ix: number = Math.floor(sx);
              const iy: number = Math.floor(sy);
              const fx: number = sx - ix;
              const fy: number = sy - iy;
              const idx: number = (iy * size + ix) * 4 + channel;

              return (
                sourceData[idx] * (1 - fx) * (1 - fy) +
                sourceData[idx + 4] * fx * (1 - fy) +
                sourceData[idx + size * 4] * (1 - fx) * fy +
                sourceData[idx + size * 4 + 4] * fx * fy
              );
            }

            return 0;
          };

          const rK: number = distortion - (activeAberration / r) * normDist;
          const gK: number = distortion;
          const bK: number = distortion + (activeAberration / r) * normDist;

          const outIdx: number = (y * size + x) * 4;

          out[outIdx] = sample(rK, 0);
          out[outIdx + 1] = sample(gK, 1);
          out[outIdx + 2] = sample(bK, 2);
          out[outIdx + 3] = sample(gK, 3);
        }
      }
    }

    this.lensCtx.clearRect(0, 0, this.lensCanvas.width, this.lensCanvas.height);
    this.lensCtx.putImageData(outputImageData, 0, 0);

    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    this.ctx.clip();
    this.ctx.drawImage(
      this.lensCanvas,
      0,
      0,
      size,
      size,
      x1 / dpr,
      y1 / dpr,
      size / dpr,
      size / dpr,
    );
    this.ctx.restore();
  }

  private drawLensOverlays(centerX: number, centerY: number, radius: number): void {
    const outerRadius: number = radius + 2;
    this.ctx.save();

    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    this.ctx.clip();

    // Rainbow Glares (Prismatic effect) - restricted to sides
    this.drawRainbowGlares(centerX, centerY, radius);

    this.ctx.restore();

    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, outerRadius, 0, Math.PI * 2);
    this.ctx.strokeStyle = '#272727';
    this.ctx.lineWidth = 4;
    this.ctx.stroke();
    this.ctx.restore();
  }

  private drawRainbowGlares(centerX: number, centerY: number, radius: number): void {
    this.ctx.save();
    this.ctx.globalCompositeOperation = 'screen'; // Blend rainbows on top

    const glares = [
      { angle: 0, size: 0.9, opacity: 0.6 }, // Right glare
      { angle: Math.PI, size: 1.0, opacity: 0.5 }, // Left glare
    ];

    glares.forEach(glare => {
      this.ctx.save();
      this.ctx.translate(centerX, centerY);
      this.ctx.rotate(glare.angle);

      const gradient: CanvasGradient = this.ctx.createLinearGradient(0, radius - 20, 0, radius + 2);

      gradient.addColorStop(0, `rgba(255, 0, 0, 0)`);
      gradient.addColorStop(0.15, `rgba(255, 0, 100, ${glare.opacity})`);
      gradient.addColorStop(0.3, `rgba(255, 200, 0, ${glare.opacity})`);
      gradient.addColorStop(0.5, `rgba(0, 255, 150, ${glare.opacity * 0.9})`);
      gradient.addColorStop(0.7, `rgba(0, 150, 255, ${glare.opacity})`);
      gradient.addColorStop(1, `rgba(150, 0, 255, 0)`);

      this.ctx.beginPath();
      this.ctx.arc(0, 0, radius - 4, -glare.size / 2, glare.size / 2);
      this.ctx.lineWidth = 14;
      this.ctx.strokeStyle = gradient;
      this.ctx.stroke();
      this.ctx.restore();
    });

    this.ctx.restore();
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
  ): void {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }
}
