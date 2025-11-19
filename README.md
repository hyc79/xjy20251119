# 智能自动售货系统

## 📋 项目简介

这是一个基于JavaScript类与对象的自动售货系统，实现了完整的商品管理、销售和补货功能，并提供了现代化的可视化操作界面。

## 🏗️ 实现步骤

### 第一步：设计类结构

#### 1. 商品类 (Product)
- **属性**：
  - `name`：商品名称
  - `price`：商品价格  
  - `stock`：商品库存

- **方法**：
  - `getInfo()`：获取商品信息
  - `hasEnoughStock(quantity)`：检查库存是否充足
  - `reduceStock(quantity)`：减少库存
  - `addStock(quantity)`：增加库存

#### 2. 售货机类 (SellingMachine)
- **属性**：
  - `products`：商品列表数组

- **方法**：
  - `initProducts()`：初始化默认商品
  - `listProducts()`：列出所有商品
  - `findProduct(name)`：查找指定商品
  - `restock(name, quantity)`：补货功能
  - `sellProduct(name, quantity, money)`：销售商品
  - `getProductsForDisplay()`：获取显示用的商品信息

### 第二步：实现核心功能

#### 1. 商品管理
- 创建商品实例并初始化售货机
- 实现商品的增删改查功能
- 库存管理和状态检查

#### 2. 销售功能
- 商品存在性验证
- 库存充足性检查
- 金额计算和找零逻辑
- 交易结果反馈

#### 3. 补货功能
- 指定商品补货
- 库存数量更新
- 操作结果反馈

### 第三步：创建可视化界面

#### 1. HTML结构
- 响应式布局设计
- 商品展示网格
- 操作表单区域
- 统计信息面板

#### 2. CSS样式
- 现代化渐变设计
- 卡片式商品展示
- 动画和过渡效果
- 移动端适配

#### 3. JavaScript交互
- 模块化导入导出
- DOM操作和事件处理
- 实时数据更新
- 用户友好的消息提示

## 🚀 使用方法

### 1. 直接运行JavaScript
```bash
# 在浏览器控制台测试
node vendingMachine.js
```

### 2. 打开网页界面
```bash
# 用浏览器打开HTML文件
# 双击 index.html 或在浏览器中打开
```

## 📁 文件结构

```
自动售货系统/
├── vendingMachine.js    # 核心业务逻辑（Product类和SellingMachine类）
├── index.html          # 可视化操作界面
├── README.md           # 项目说明文档
├── 创建对象2.js        # 对象创建示例代码
└── 类与对象.js         # 类与对象基础示例
```

## 🎯 核心特性

### ✨ 功能特性
- 📦 商品列表展示
- 💰 商品购买销售
- 📥 库存补充管理
- 📊 实时统计信息
- 🎨 现代化UI界面
- 📱 响应式设计

### 🔧 技术特点
- ES6模块化开发
- 面向对象编程
- 事件驱动交互
- 响应式布局
- 动画效果增强

## 💡 代码解析

### 类与对象的应用

```javascript
// 商品类 - 封装商品属性和行为
class Product {
    constructor(name, price, stock) {
        this.name = name;    // 商品名称
        this.price = price;  // 商品价格
        this.stock = stock;  // 商品库存
    }
    
    // 方法：获取商品信息
    getInfo() {
        return `${this.name} - 价格: ¥${this.price} - 库存: ${this.stock}`;
    }
}

// 售货机类 - 管理商品集合和业务逻辑
class SellingMachine {
    constructor() {
        this.products = [];  // 商品数组
        this.initProducts(); // 初始化商品
    }
    
    // 方法：销售商品
    sellProduct(name, quantity, money) {
        const product = this.findProduct(name);
        // 业务逻辑处理...
    }
}
```

### 关键概念理解

1. **封装**：将数据（属性）和操作数据的方法封装在类中
2. **继承**：虽然本例中没有使用继承，但体现了面向对象的思想
3. **多态**：不同商品对象可以调用相同的方法
4. **抽象**：隐藏实现细节，提供简洁的接口

## 🌟 扩展功能建议

1. **数据持久化**：使用localStorage保存商品数据
2. **用户系统**：添加用户登录和管理功能
3. **支付集成**：接入真实支付接口
4. **报表统计**：销售数据分析和图表展示
5. **多语言支持**：国际化功能
6. **商品分类**：按类别管理商品
7. **促销活动**：折扣和优惠券功能

## 📞 技术支持

作者：xujiayi  
时间：2025年11月19日  
版本：v1.0

---

**学习要点**：通过本项目深入理解JavaScript类与对象的概念，掌握面向对象编程的基本思想和实际应用。