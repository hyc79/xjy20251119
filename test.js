// 测试脚本 - 运行自动售货系统测试
import { Product, SellingMachine } from './vendingMachine.js';

console.log('🏪 自动售货系统测试开始...\n');

// 创建售货机实例
const machine = new SellingMachine();

// 1. 列出所有商品
machine.listProducts();

// 2. 测试补货
console.log('\n📦 测试补货功能：');
machine.restock('可乐', 5);
machine.restock('不存在商品', 3);

// 3. 测试销售 - 成功案例
console.log('\n💰 测试销售功能：');
let result = machine.sellProduct('可乐', 2, 10);
console.log(result.message);

// 4. 测试销售 - 金额不足
result = machine.sellProduct('薯片', 1, 3);
console.log(result.message);

// 5. 测试销售 - 库存不足
result = machine.sellProduct('矿泉水', 20, 50);
console.log(result.message);

// 6. 测试销售 - 商品不存在
result = machine.sellProduct('不存在商品', 1, 10);
console.log(result.message);

// 7. 显示最终商品列表
console.log('\n📋 最终商品列表：');
machine.listProducts();

console.log('\n✅ 测试完成！');