import QRCode from 'qrcode';
import type { InquiryItem, Product, StoreConfig } from '../types';
import { CATEGORY_LABELS } from '../types';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
): number {
  let line = '';
  let lineCount = 0;
  let currY = y;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const testLine = line + ch;
    if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(line.slice(0, -1) + '…', x, currY);
        return currY + lineHeight;
      }
      ctx.fillText(line, x, currY);
      line = ch;
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currY);
    currY += lineHeight;
  }
  return currY;
}

/** 生成单品分享竖版海报（1080×1440，浅底深码高容错二维码） */
export async function generateProductPoster(
  product: Product,
  config: StoreConfig
): Promise<string> {
  const W = 1080;
  const H = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // 深胡桃木底色渐变
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#1C130E');
  bg.addColorStop(0.55, '#0F0A07');
  bg.addColorStop(1, '#1A120C');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 暖琥珀光晕
  const glow = ctx.createRadialGradient(W / 2, 420, 40, W / 2, 420, 460);
  glow.addColorStop(0, 'rgba(255, 184, 92, 0.22)');
  glow.addColorStop(1, 'rgba(255, 184, 92, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 宣纸内框卡片
  drawRoundedRect(ctx, 64, 64, W - 128, H - 128, 36);
  const paper = ctx.createLinearGradient(64, 64, W - 64, H - 64);
  paper.addColorStop(0, '#FAF6F0');
  paper.addColorStop(1, '#EBE0CF');
  ctx.fillStyle = paper;
  ctx.fill();

  // 烫金内边框
  drawRoundedRect(ctx, 88, 88, W - 176, H - 176, 26);
  ctx.strokeStyle = 'rgba(176, 141, 38, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 顶部品牌抬头
  ctx.fillStyle = '#8A6B19';
  ctx.font = 'bold 28px "Songti SC", STSong, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`✦  ${config.storeName} · ${config.storeSubtitle}  ✦`, W / 2, 160);

  // 中央典雅酒瓶/器皿徽章展框
  drawRoundedRect(ctx, 180, 210, W - 360, 490, 28);
  const boxGrad = ctx.createLinearGradient(180, 210, 180, 700);
  boxGrad.addColorStop(0, '#231913');
  boxGrad.addColorStop(1, '#0F0A07');
  ctx.fillStyle = boxGrad;
  ctx.fill();

  const spot = ctx.createRadialGradient(W / 2, 430, 10, W / 2, 430, 240);
  spot.addColorStop(0, `${product.accentColor || '#D4AF37'}66`);
  spot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spot;
  ctx.fill();

  // 抽象酒瓶剪影（避免空框）
  ctx.save();
  ctx.translate(W / 2, 460);
  ctx.fillStyle = product.accentColor || '#B8860B';
  ctx.strokeStyle = '#E9CB6B';
  ctx.lineWidth = 3;
  if (product.category === 'cigar') {
    drawRoundedRect(ctx, -110, -55, 220, 110, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E9CB6B';
    ctx.fillRect(-100, -10, 200, 16);
  } else {
    // 瓶颈
    drawRoundedRect(ctx, -28, -165, 56, 85, 8);
    ctx.fill();
    ctx.stroke();
    // 瓶肩与瓶身
    drawRoundedRect(ctx, -68, -90, 136, 220, 26);
    ctx.fill();
    ctx.stroke();
    // 宣纸酒标
    drawRoundedRect(ctx, -50, -30, 100, 110, 8);
    ctx.fillStyle = '#F2EADF';
    ctx.fill();
    ctx.fillStyle = '#261B14';
    ctx.font = 'bold 26px "Songti SC", STSong, serif';
    ctx.fillText(product.brand.slice(0, 4), 0, 24);
    ctx.font = '18px sans-serif';
    ctx.fillStyle = '#8A6B19';
    ctx.fillText(product.id, 0, 56);
  }
  ctx.restore();

  // 分类标签
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8A6B19';
  ctx.font = 'bold 24px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(`${CATEGORY_LABELS[product.category]}  ·  ${product.origin}`, W / 2, 768);

  // 商品标题
  ctx.fillStyle = '#261B14';
  ctx.font = 'bold 48px "Songti SC", STSong, Georgia, serif';
  const afterTitle = wrapText(ctx, product.name, W / 2, 836, W - 260, 62, 2);

  // 价格/询价标识
  ctx.fillStyle = '#9E6E14';
  ctx.font = 'bold 34px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(
    product.priceDisplayMode === 'reference' && product.referencePrice
      ? `参考价 ¥${product.referencePrice.toLocaleString()}（到店为准）`
      : product.inquiryText,
    W / 2,
    afterTitle + 22
  );

  // 风味标签
  const tagsText = product.flavorTags.map((t) => `# ${t}`).join('    ');
  ctx.fillStyle = '#5C4A3D';
  ctx.font = '26px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(tagsText, W / 2, afterTitle + 84);

  // 店长推荐语
  ctx.fillStyle = '#4A392E';
  ctx.font = '26px -apple-system, "PingFang SC", sans-serif';
  wrapText(ctx, `“${product.ownerNote}”`, W / 2, afterTitle + 148, W - 280, 40, 2);

  // 底部分割线
  ctx.strokeStyle = 'rgba(138, 107, 25, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(130, 1110);
  ctx.lineTo(W - 130, 1110);
  ctx.stroke();

  // 浅底深码高容错二维码（严格遵循扫码铁律）
  const baseUrl = window.location.origin + window.location.pathname;
  const shareUrl = `${baseUrl}?sku=${encodeURIComponent(product.id)}`;
  const qrDataUrl = await QRCode.toDataURL(shareUrl, {
    width: 220,
    margin: 2,
    errorCorrectionLevel: 'H',
    color: {
      dark: '#261B14',
      light: '#FFFFFF',
    },
  });

  const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = qrDataUrl;
  });

  drawRoundedRect(ctx, 140, 1142, 168, 168, 14);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.drawImage(qrImg, 148, 1150, 152, 152);

  // 右侧扫码文案
  ctx.textAlign = 'left';
  ctx.fillStyle = '#261B14';
  ctx.font = 'bold 30px "Songti SC", STSong, serif';
  ctx.fillText('长按识别二维码 · 查看藏品详情', 338, 1196);
  ctx.fillStyle = '#5C4A3D';
  ctx.font = '24px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(`微信号：${config.contacts.wechatId}`, 338, 1242);
  ctx.fillText('实体持证门店 · 仅作数字展示，欢迎到店品鉴', 338, 1284);

  return canvas.toDataURL('image/png');
}

/** 生成意向询价长图（带品牌水印） */
export async function generateInquiryImage(
  items: InquiryItem[],
  note: string,
  config: StoreConfig
): Promise<string> {
  const W = 900;
  const rowH = 128;
  const H = 360 + items.length * rowH + (note.trim() ? 110 : 0) + 170;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F2EADF';
  ctx.fillRect(0, 0, W, H);

  // 顶部深色页眉
  ctx.fillStyle = '#16100C';
  ctx.fillRect(0, 0, W, 200);
  ctx.fillStyle = '#E9CB6B';
  ctx.textAlign = 'center';
  ctx.font = 'bold 42px "Songti SC", STSong, serif';
  ctx.fillText(config.storeName, W / 2, 92);
  ctx.fillStyle = '#B5A798';
  ctx.font = '24px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText('意向藏品询价清单 · 欢迎发送给石小姐核实实时行情与现货', W / 2, 146);

  // 清单明细
  let y = 246;
  ctx.textAlign = 'left';
  items.forEach((item, index) => {
    drawRoundedRect(ctx, 48, y, W - 96, rowH - 20, 16);
    ctx.fillStyle = '#FAF6F0';
    ctx.fill();
    ctx.strokeStyle = 'rgba(176, 141, 38, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#8A6B19';
    ctx.font = 'bold 22px -apple-system, sans-serif';
    ctx.fillText(`0${index + 1}`.slice(-2) + ` · ${item.product.id}`, 76, y + 38);

    ctx.fillStyle = '#261B14';
    ctx.font = 'bold 28px "Songti SC", STSong, serif';
    ctx.fillText(item.product.name.slice(0, 22), 76, y + 78);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#9E6E14';
    ctx.font = 'bold 26px -apple-system, sans-serif';
    ctx.fillText(`× ${item.quantity}`, W - 76, y + 48);

    ctx.fillStyle = '#5C4A3D';
    ctx.font = '22px -apple-system, sans-serif';
    ctx.fillText(
      item.product.priceDisplayMode === 'reference' && item.product.referencePrice
        ? `参考价 ¥${item.product.referencePrice}`
        : '私信询价',
      W - 76,
      y + 82
    );
    ctx.textAlign = 'left';
    y += rowH;
  });

  if (note.trim()) {
    drawRoundedRect(ctx, 48, y + 10, W - 96, 86, 14);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.12)';
    ctx.fill();
    ctx.fillStyle = '#261B14';
    ctx.font = 'bold 22px -apple-system, sans-serif';
    ctx.fillText(`预算/送礼备注：${note.trim().slice(0, 32)}`, 76, y + 60);
    y += 110;
  }

  // 页脚
  ctx.textAlign = 'center';
  ctx.fillStyle = '#5C4A3D';
  ctx.font = '22px -apple-system, sans-serif';
  ctx.fillText(`微信：${config.contacts.wechatId}  |  ${config.businessHours}`, W / 2, H - 96);
  ctx.fillStyle = '#8C7A6B';
  ctx.font = '18px -apple-system, sans-serif';
  ctx.fillText('本站仅作线下展厅数字展示 · 年份与品相以门店实物为准', W / 2, H - 56);

  return canvas.toDataURL('image/png');
}
