import fs from 'node:fs';
import path from 'node:path';

/**
 * 商品数据校验脚本（也可扩展为 CSV/Excel -> products.json 自动转换）
 * 运行方式：npm run sync:products
 */
const productsPath = path.resolve('public/data/products.json');

if (!fs.existsSync(productsPath)) {
  console.error('❌ 未找到 public/data/products.json');
  process.exit(1);
}

const raw = fs.readFileSync(productsPath, 'utf-8');
let products;
try {
  products = JSON.parse(raw);
} catch (err) {
  console.error('❌ JSON 格式错误：', err.message);
  process.exit(1);
}

if (!Array.isArray(products)) {
  console.error('❌ products.json 根节点必须是数组');
  process.exit(1);
}

const validCategories = new Set(['baijiu', 'whisky', 'wine', 'cigar', 'tobacco', 'accessory']);
const seenIds = new Set();
const errors = [];

products.forEach((p, idx) => {
  const prefix = `第 ${idx + 1} 条 (${p.id ?? '无ID'})`;
  if (!p.id) errors.push(`${prefix}: 缺少 id`);
  if (seenIds.has(p.id)) errors.push(`${prefix}: id 重复`);
  seenIds.add(p.id);

  if (!p.name) errors.push(`${prefix}: 缺少 name`);
  if (!validCategories.has(p.category)) errors.push(`${prefix}: 非法 category "${p.category}"`);
  if (!['inquiry', 'reference'].includes(p.priceDisplayMode)) {
    errors.push(`${prefix}: priceDisplayMode 必须是 inquiry 或 reference`);
  }
  if (p.category === 'tobacco' && p.disablePoster !== true) {
    errors.push(`${prefix}: 合规红线——名烟类目必须设置 disablePoster: true`);
  }
  if (p.category === 'tobacco' && p.priceDisplayMode === 'reference') {
    errors.push(`${prefix}: 合规红线——名烟类目禁止外网明码标价，请改为 inquiry`);
  }
});

if (errors.length > 0) {
  console.error(`❌ 校验失败，共 ${errors.length} 个问题：`);
  errors.forEach((e) => console.error('  -', e));
  process.exit(1);
}

console.log(`✅ 校验通过！共 ${products.length} 款 SKU，合规与数据结构均正常。`);
