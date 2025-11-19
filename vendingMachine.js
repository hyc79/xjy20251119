// 自动售货系统 - 作者：xujiayi @20251119

// 商品类 - 定义商品的属性和行为
class Product {
    /**
     * 构造函数 - 创建商品实例
     * @param {string} name - 商品名称
     * @param {number} price - 商品价格
     * @param {number} stock - 商品库存
     */
    constructor(name, price, stock) {
        this.name = name;        // 商品名称
        this.price = price;      // 商品价格
        this.stock = stock;      // 商品库存
    }

    /**
     * 获取商品信息
     * @returns {string} 商品信息的字符串表示
     */
    getInfo() {
        return `${this.name} - 价格: ¥${this.price} - 库存: ${this.stock}`;
    }

    /**
     * 检查库存是否充足
     * @param {number} quantity - 需要的数量
     * @returns {boolean} 库存是否充足
     */
    hasEnoughStock(quantity) {
        return this.stock >= quantity;
    }

    /**
     * 减少库存
     * @param {number} quantity - 减少的数量
     * @returns {boolean} 操作是否成功
     */
    reduceStock(quantity) {
        if (this.hasEnoughStock(quantity)) {
            this.stock -= quantity;
            return true;
        }
        return false;
    }

    /**
     * 增加库存
     * @param {number} quantity - 增加的数量
     */
    addStock(quantity) {
        this.stock += quantity;
    }
}

// 售货机类 - 管理商品和销售操作
class SellingMachine {
    /**
     * 构造函数 - 初始化售货机
     */
    constructor() {
        this.products = [];  // 商品列表
        this.initProducts(); // 初始化默认商品
    }

    /**
     * 初始化默认商品
     */
    initProducts() {
        // 添加一些默认商品到售货机
        this.products.push(new Product('可乐', 3.5, 10));
        this.products.push(new Product('雪碧', 3.5, 8));
        this.products.push(new Product('矿泉水', 2.0, 15));
        this.products.push(new Product('薯片', 5.0, 6));
        this.products.push(new Product('巧克力', 4.5, 12));
        this.products.push(new Product('饼干', 3.0, 9));
    }

    /**
     * 列出所有商品
     */
    listProducts() {
        console.log('===== 售货机商品列表 =====');
        if (this.products.length === 0) {
            console.log('售货机暂无商品！');
            return;
        }
        
        this.products.forEach((product, index) => {
            console.log(`${index + 1}. ${product.getInfo()}`);
        });
        console.log('========================');
    }

    /**
     * 根据名称查找商品
     * @param {string} name - 商品名称
     * @returns {Product|null} 找到的商品或null
     */
    findProduct(name) {
        return this.products.find(product => product.name === name) || null;
    }

    /**
     * 补货 - 给指定商品添加库存
     * @param {string} name - 商品名称
     * @param {number} quantity - 补货数量
     * @returns {boolean} 补货是否成功
     */
    restock(name, quantity) {
        const product = this.findProduct(name);
        if (product) {
            product.addStock(quantity);
            console.log(`✅ 补货成功：${name} 增加 ${quantity} 个，当前库存：${product.stock}`);
            return true;
        } else {
            console.log(`❌ 补货失败：未找到商品 "${name}"`);
            return false;
        }
    }

    /**
     * 销售商品
     * @param {string} name - 商品名称
     * @param {number} quantity - 购买数量
     * @param {number} money - 支付金额
     * @returns {Object} 销售结果
     */
    sellProduct(name, quantity, money) {
        const product = this.findProduct(name);
        
        // 检查商品是否存在
        if (!product) {
            return { success: false, message: `❌ 销售失败：未找到商品 "${name}"` };
        }

        // 检查库存是否充足
        if (!product.hasEnoughStock(quantity)) {
            return { success: false, message: `❌ 销售失败：${name} 库存不足，当前库存：${product.stock}` };
        }

        // 计算总价
        const totalPrice = product.price * quantity;

        // 检查金额是否足够
        if (money < totalPrice) {
            return { 
                success: false, 
                message: `❌ 销售失败：金额不足！需要 ¥${totalPrice}，您支付了 ¥${money}，还差 ¥${(totalPrice - money).toFixed(2)}` 
            };
        }

        // 执行销售：减少库存并计算找零
        product.reduceStock(quantity);
        const change = money - totalPrice;

        return {
            success: true,
            message: `✅ 购买成功！商品：${name} × ${quantity}，总价：¥${totalPrice}，支付：¥${money}，找零：¥${change.toFixed(2)}`,
            change: change,
            product: product,
            quantity: quantity
        };
    }

    /**
     * 获取所有商品信息（用于界面显示）
     * @returns {Array} 商品信息数组
     */
    getProductsForDisplay() {
        return this.products.map(product => ({
            name: product.name,
            price: product.price,
            stock: product.stock,
            info: product.getInfo()
        }));
    }
}

// 控制台测试函数
function testConsole() {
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
}

// 注意：如需测试，请运行 node test.js

// 导出类供其他模块使用
export { Product, SellingMachine };