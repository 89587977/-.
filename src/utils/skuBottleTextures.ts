import type { Product } from '../types';

/**
 * 为每一款真实 SKU 绘制高辨识度、哑光手工纸艺风格的正面瓶身/礼盒插画（1-to-1 映射）。
 * 均遵循 papercraft 规范：暗暖褐切边 + 仅左侧受光纸芯高光 + 淡投影 + 哑光无塑料反光。
 */
export function drawSkuIllustration(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  product: Product,
  options?: { transparentBg?: boolean }
) {
  ctx.clearRect(0, 0, w, h);

  if (!options?.transparentBg) {
    ctx.fillStyle = '#E8DAC1';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#F6EDDD';
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.52, Math.min(w, h) * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.scale(w / 200, h / 260);
  const ink = '#332015';

  // 轻微投影
  const withDrop = (fn: () => void) => {
    ctx.save();
    ctx.shadowColor = 'rgba(62, 34, 16, 0.28)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 5;
    fn();
    ctx.restore();
  };

  const highlightLeft = (x: number, y1: number, y2: number, lw = 4) => {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 248, 232, 0.52)';
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.stroke();
    ctx.restore();
  };

  switch (product.id) {
    case 'BJ-001': {
      // 贵州茅台 飞天 53度：经典乳白瓷瓶 + 金盖红飘带 + 斜向红标
      withDrop(() => {
        ctx.fillStyle = '#F4EFE4';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(62, 80, 76, 152, 16);
        ctx.fill();
        ctx.stroke();
        // 瓶颈
        ctx.fillStyle = '#EFE7D8';
        ctx.beginPath();
        ctx.roundRect(80, 40, 40, 46, 6);
        ctx.fill();
        ctx.stroke();
        // 金红封帽
        ctx.fillStyle = '#B82B23';
        ctx.beginPath();
        ctx.roundRect(78, 22, 44, 24, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#D1A242';
        ctx.fillRect(80, 26, 40, 9);
      });
      // 双红飘带
      ctx.fillStyle = '#B82B23';
      ctx.beginPath();
      ctx.moveTo(84, 48);
      ctx.lineTo(66, 98);
      ctx.lineTo(76, 102);
      ctx.lineTo(94, 50);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(100, 48);
      ctx.lineTo(126, 96);
      ctx.lineTo(116, 102);
      ctx.lineTo(92, 50);
      ctx.closePath();
      ctx.fill();
      // 斜向飞天红标
      ctx.save();
      ctx.translate(100, 156);
      ctx.rotate(-0.34);
      ctx.fillStyle = '#FAF4E8';
      ctx.fillRect(-38, -28, 76, 56);
      ctx.fillStyle = '#B82B23';
      ctx.fillRect(-38, -28, 76, 18);
      ctx.fillRect(-38, 12, 76, 16);
      ctx.fillStyle = '#F6DF98';
      ctx.font = 'bold 14px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('貴州茅台', 0, -14);
      ctx.fillStyle = '#B82B23';
      ctx.font = 'bold 16px "Songti SC", serif';
      ctx.fillText('飞天', 0, 5);
      ctx.fillStyle = '#F6DF98';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText('53%vol 500ml', 0, 24);
      ctx.restore();
      highlightLeft(71, 96, 214);
      break;
    }

    case 'BJ-002': {
      // 五粮液 第八代 普五：透明鼓腹水晶瓶 + 红底金字五粮液标
      withDrop(() => {
        ctx.fillStyle = '#E8DFCC';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(82, 42);
        ctx.lineTo(118, 42);
        ctx.lineTo(122, 82);
        ctx.quadraticCurveTo(148, 118, 138, 178);
        ctx.quadraticCurveTo(132, 224, 120, 232);
        ctx.lineTo(80, 232);
        ctx.quadraticCurveTo(68, 224, 62, 178);
        ctx.quadraticCurveTo(52, 118, 78, 82);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // 金红瓶盖
        ctx.fillStyle = '#C99B45';
        ctx.beginPath();
        ctx.roundRect(79, 20, 42, 26, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#A82622';
        ctx.fillRect(82, 40, 36, 12);
      });
      // 红底牌匾
      ctx.fillStyle = '#A82622';
      ctx.beginPath();
      ctx.roundRect(68, 124, 64, 72, 6);
      ctx.fill();
      ctx.strokeStyle = '#E8C56E';
      ctx.lineWidth = 2;
      ctx.strokeRect(72, 128, 56, 64);
      ctx.fillStyle = '#F8ECD0';
      ctx.font = 'bold 17px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('五粮液', 100, 158);
      ctx.font = '9px sans-serif';
      ctx.fillText('52%vol 普五', 100, 180);
      highlightLeft(74, 108, 210);
      break;
    }

    case 'BJ-003': {
      // 国窖1573：方正水晶瓶 + 红金方标
      withDrop(() => {
        ctx.fillStyle = '#EDE4D1';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(62, 86, 76, 146, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#D1A242';
        ctx.beginPath();
        ctx.roundRect(80, 26, 40, 62, 6);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = '#9E2320';
      ctx.fillRect(68, 122, 64, 76);
      ctx.strokeStyle = '#E3C069';
      ctx.lineWidth = 2;
      ctx.strokeRect(72, 126, 56, 68);
      ctx.fillStyle = '#F7E7B8';
      ctx.font = 'bold 17px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('國窖', 100, 154);
      ctx.font = 'bold 15px serif';
      ctx.fillText('1573', 100, 178);
      highlightLeft(71, 98, 216);
      break;
    }

    case 'BJ-004': {
      // 酒鬼酒 内参：紫砂陶坛圆肚瓶
      withDrop(() => {
        ctx.fillStyle = '#5E3828';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(100, 160, 44, 68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // 短瓶颈与红金封口
        ctx.fillStyle = '#4A2B1E';
        ctx.beginPath();
        ctx.roundRect(82, 74, 36, 30, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#C99B45';
        ctx.beginPath();
        ctx.roundRect(80, 58, 40, 18, 5);
        ctx.fill();
        ctx.stroke();
      });
      // 竖版古印标
      ctx.fillStyle = '#EED9B2';
      ctx.fillRect(82, 118, 36, 82);
      ctx.strokeStyle = '#8F2924';
      ctx.lineWidth = 2;
      ctx.strokeRect(85, 121, 30, 76);
      ctx.fillStyle = '#8F2924';
      ctx.font = 'bold 18px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('内', 100, 150);
      ctx.fillText('参', 100, 176);
      highlightLeft(68, 124, 192, 5);
      break;
    }

    case 'BJ-005': {
      // 青花郎：釉下青花宝瓶
      withDrop(() => {
        ctx.fillStyle = '#F2EFE8';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(64, 84, 72, 148, 22);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#244A73';
        ctx.beginPath();
        ctx.roundRect(80, 26, 40, 60, 6);
        ctx.fill();
        ctx.stroke();
      });
      // 青花云肩纹
      ctx.fillStyle = '#244A73';
      ctx.fillRect(66, 102, 68, 14);
      ctx.fillRect(66, 200, 68, 14);
      ctx.fillStyle = '#9E2320';
      ctx.fillRect(76, 132, 48, 54);
      ctx.fillStyle = '#F7EFE0';
      ctx.font = 'bold 14px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('青花郎', 100, 160);
      ctx.font = '9px sans-serif';
      ctx.fillText('53%vol', 100, 176);
      highlightLeft(72, 100, 212);
      break;
    }

    case 'WS-001': {
      // 麦卡伦 12年 双雪莉桶
      withDrop(() => {
        ctx.fillStyle = '#A66323';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(66, 94, 68, 138, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#33241B';
        ctx.beginPath();
        ctx.roundRect(84, 30, 32, 66, 5);
        ctx.fill();
        ctx.stroke();
      });
      // 经典白底双雪莉标
      ctx.fillStyle = '#F8F2E6';
      ctx.fillRect(70, 128, 60, 68);
      ctx.strokeStyle = '#3B2518';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(70, 128, 60, 68);
      ctx.fillStyle = '#1E3A5F';
      ctx.beginPath();
      ctx.moveTo(74, 132);
      ctx.lineTo(126, 132);
      ctx.lineTo(100, 144);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2C1B12';
      ctx.font = 'bold 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('MACALLAN', 100, 162);
      ctx.fillStyle = '#8F2924';
      ctx.font = 'bold 20px Georgia, serif';
      ctx.fillText('12', 100, 184);
      highlightLeft(74, 106, 214);
      break;
    }

    case 'WS-002': {
      // 山崎 12年 单一麦芽
      withDrop(() => {
        ctx.fillStyle = '#C4812E';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(68, 88, 64, 144, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#8A5218';
        ctx.beginPath();
        ctx.roundRect(84, 24, 32, 68, 5);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = '#FAF4E8';
      ctx.fillRect(72, 122, 56, 78);
      ctx.fillStyle = '#2C1B12';
      ctx.font = 'bold 20px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('山崎', 100, 154);
      ctx.fillStyle = '#9E6E14';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.fillText('12', 100, 178);
      ctx.fillStyle = '#5C4332';
      ctx.font = '8px sans-serif';
      ctx.fillText('SINGLE MALT', 100, 192);
      highlightLeft(75, 100, 214);
      break;
    }

    case 'WS-003': {
      // 轩尼诗 X.O 干邑弧形酒樽
      withDrop(() => {
        ctx.fillStyle = '#6E3213';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(100, 168, 46, 62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#2B1B12';
        ctx.beginPath();
        ctx.roundRect(85, 58, 30, 56, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#C99B45';
        ctx.fillRect(83, 52, 34, 14);
      });
      ctx.strokeStyle = '#DFBF72';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(100, 168, 36, 48, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#F2E5CF';
      ctx.fillRect(74, 146, 52, 42);
      ctx.fillStyle = '#2C1B12';
      ctx.font = 'bold 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Hennessy', 100, 164);
      ctx.fillStyle = '#8F2924';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.fillText('X.O', 100, 182);
      highlightLeft(68, 134, 198, 5);
      break;
    }

    case 'WN-001':
    case 'WN-002': {
      // 奔富 Bin 407 / 拉菲 传奇波尔多
      const isPenfolds = product.id === 'WN-001';
      withDrop(() => {
        ctx.fillStyle = isPenfolds ? '#2E1818' : '#243526';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(70, 92, 60, 140, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isPenfolds ? '#8F2320' : '#6B1C20';
        ctx.beginPath();
        ctx.roundRect(85, 22, 30, 72, 4);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = '#FAF4E8';
      ctx.fillRect(74, 128, 52, 70);
      ctx.fillStyle = isPenfolds ? '#9E2320' : '#2C1B12';
      ctx.font = 'bold 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(isPenfolds ? 'Penfolds' : 'LAFITE', 100, 150);
      ctx.font = 'bold 16px Georgia, serif';
      ctx.fillText(isPenfolds ? '407' : '传奇', 100, 174);
      ctx.fillStyle = '#5C4332';
      ctx.font = '8px sans-serif';
      ctx.fillText(isPenfolds ? 'BIN 407' : 'BORDEAUX', 100, 190);
      highlightLeft(78, 106, 214);
      break;
    }

    case 'CG-001':
    case 'CG-002':
    case 'CG-003': {
      const boxBg =
        product.id === 'CG-001' ? '#C99B30' : product.id === 'CG-002' ? '#7D3B26' : '#F2E5CF';
      const labelFg = product.id === 'CG-003' ? '#2C1B12' : '#FAF3E5';
      withDrop(() => {
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(24, 86, 152, 96, 8);
        ctx.fill();
        ctx.stroke();
      });
      // 高希霸黑白方格带 / 蒙特双框 / 大卫杜夫烫金框
      if (product.id === 'CG-001') {
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#261B14' : '#FAF3E5';
          ctx.fillRect(32 + i * 17, 94, 17, 14);
        }
      }
      ctx.strokeStyle = product.id === 'CG-003' ? '#C99B45' : '#FAF3E5';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 114, 128, 56);
      ctx.fillStyle = labelFg;
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(product.brand.slice(0, 11), 100, 142);
      ctx.font = '10px sans-serif';
      ctx.fillText(product.id, 100, 160);
      break;
    }

    case 'TB-001':
    case 'TB-002': {
      // 外网克制概念礼盒（不画具体卷烟包装细节）
      withDrop(() => {
        ctx.fillStyle = product.id === 'TB-001' ? '#5E2B26' : '#3E4B3E';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(42, 56, 116, 156, 8);
        ctx.fill();
        ctx.stroke();
      });
      ctx.strokeStyle = '#DEC072';
      ctx.lineWidth = 2;
      ctx.strokeRect(54, 68, 92, 132);
      ctx.fillStyle = '#F2E5CF';
      ctx.beginPath();
      ctx.arc(100, 122, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5E2B26';
      ctx.font = 'bold 20px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('典', 100, 129);
      ctx.fillStyle = '#F2E5CF';
      ctx.font = '11px sans-serif';
      ctx.fillText('到店查验', 100, 174);
      break;
    }

    case 'AC-002': {
      // 水晶威士忌闻香对杯
      withDrop(() => {
        [68, 132].forEach((cx) => {
          ctx.fillStyle = '#F6EFE0';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(cx - 20, 74);
          ctx.lineTo(cx + 20, 74);
          ctx.lineTo(cx + 16, 146);
          ctx.quadraticCurveTo(cx, 166, cx - 16, 146);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#B9732E';
          ctx.fillRect(cx - 14, 124, 28, 22);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(cx, 158);
          ctx.lineTo(cx, 198);
          ctx.stroke();
          ctx.fillStyle = '#C99B45';
          ctx.beginPath();
          ctx.ellipse(cx, 200, 18, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      });
      break;
    }

    default: {
      // AC-001 便携皮盒 / AC-003 胡桃木双瓶礼盒
      withDrop(() => {
        ctx.fillStyle = product.accentColor || '#6B4226';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(40, 76, 120, 118, 8);
        ctx.fill();
        ctx.stroke();
      });
      ctx.strokeStyle = '#DFBF72';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(52, 88, 96, 94);
      ctx.fillStyle = '#F2E5CF';
      ctx.fillRect(68, 122, 64, 28);
      ctx.fillStyle = '#2C1B12';
      ctx.font = 'bold 11px "Songti SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText(product.id === 'AC-001' ? '雪松保湿盒' : '定制礼盒', 100, 140);
      break;
    }
  }

  ctx.restore();
}

