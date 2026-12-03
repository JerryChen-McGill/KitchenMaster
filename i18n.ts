import type { RestaurantConfig } from './restaurants';

export type Language = 'zh' | 'en';

const english: Record<string, string> = {
  '番茄': 'Tomato', '生菜': 'Lettuce', '洋葱': 'Onion', '牛肉饼': 'Beef Patty', '汉堡胚': 'Burger Bun', '芝士': 'Cheese', '土豆': 'Potato',
  '炸薯条': 'French Fries', '田园沙拉': 'Garden Salad', '经典汉堡': 'Classic Burger', '芝士堡': 'Cheeseburger', '蔬菜披萨': 'Vegetable Pizza', '牛排套餐': 'Steak Meal',
  '大米': 'Rice', '猪肉': 'Pork', '鸡肉': 'Chicken', '鸡蛋': 'Egg', '豆腐': 'Tofu', '葱': 'Scallion', '花生': 'Peanut', '白菜': 'Napa Cabbage', '面条': 'Noodles',
  '炒制': 'Stir-fry', '煮制': 'Boil', '炒锅': 'Wok', '煮锅': 'Cooking Pot', '高压锅': 'Pressure Cooker',
  '用于炒制菜品': 'For stir-fried dishes', '用于煮制菜品': 'For boiled dishes', '可当煮锅使用，煮类菜烹饪时间减半': 'Can be used as a cooking pot; halves cooking time for boiled dishes',
  '宫保鸡丁': 'Kung Pao Chicken', '麻婆豆腐': 'Mapo Tofu', '番茄炒蛋': 'Tomato and Egg Stir-fry', '鸡汤面': 'Chicken Noodle Soup', '白菜豆腐汤': 'Cabbage and Tofu Soup', '鸡丝粥': 'Chicken Congee',
  '西餐厅': 'Western Restaurant', '中餐厅': 'Chinese Restaurant', '汉堡、披萨与经典西式料理': 'Burgers, pizza, and Western classics', '用熟悉的经典中餐招待每一位客人。灶台上有高压锅时，煮制菜品将优先使用高压锅。': 'Serve every guest with beloved Chinese classics. When a pressure cooker is on a stove, boiling dishes will be assigned to it first.',
  '制作时长': 'Cooking Time', '售价': 'Sale Price', '利润': 'Profit', '先看顾客订单': 'Check Customer Orders', '每张订单都有指定菜品和倒计时。人气越低，同时出现的订单越少；优先处理快到时间的订单。': 'Each order has a dish and a countdown. Lower popularity means fewer orders at once. Prioritize orders close to expiring.',
  '人气': 'Popularity', '历史最高营收': 'Best Revenue', '你的分数': 'Your score', '进入了排行榜！': 'made the leaderboard!', '安装中': 'Installing', '新手指引': 'Tutorial', '秒': 's', '空灶台': 'Empty station', '购买': 'Buy',
  '缺料就去进货': 'Restock When Needed', '左边可以购买食材，等配送到货后会放进右侧仓库。': 'Buy ingredients on the left. Delivered items will appear in the warehouse on the right.',
  '选择菜谱开始做菜': 'Choose a Recipe', '查看菜谱需要的食材和时间，再点击烹饪。食材会从仓库扣除。': 'Check the ingredients and cooking time, then start cooking. Ingredients are taken from your stock.',
  '灶台负责烹饪': 'Cook at the Stations', '菜做好后，上方对应订单会出现上菜按钮。完成订单才能赚钱。': 'When a dish is ready, a Serve button appears on its order. Complete orders to earn money.',
  '目标是增加饭店资金': 'Grow Your Restaurant', '在倒计时结束前尽量赚取更多资金。人气会影响同时出现的订单数，资金不足时暂时无法进货，但都不会提前结束游戏。': 'Earn as much as you can before time runs out. Popularity affects how many orders appear at once. Low funds prevent restocking, but do not end the game early.',
  '倒计时也能暂停': 'Pause the Timer', '点击右上角时间可以暂停或继续。随时点右上角问号，可以重看这份指引。': 'Click the timer in the top right to pause or resume. Select the question mark at any time to review this guide.',
  '资金不足，无法购买原材料!': 'Not enough money to buy ingredients!', '余额不足!': 'Insufficient funds!', '仓库中没有该食材!': 'No such ingredient in stock!', '没有可用的灶台!': 'No available cooking station!',
  '灶台上没有对应的菜品!': 'There is no matching dish on a station!', '菜品已丢弃': 'Dish discarded', '订单过期!': 'Order expired!', '资金不足，无法安装新灶台!': 'Not enough money to install a station!',
  '资金不足，无法购买锅具!': 'Not enough money to buy cookware!', '已撤下锅具': 'Cookware removed', '库存已满（含配送中）': 'Stock is full, including deliveries', '游戏已暂停': 'Game paused',
  '开始烹饪': 'Start Cooking', '有订单需要这道菜': 'An order needs this dish', '查看食材和烹饪时间': 'View ingredients and cooking time', '返回正面': 'Show front', '点击翻面': 'Click to flip',
  '食材不足，点击查看缺少的食材': 'Not enough ingredients. Click to see what is missing', '灶台': 'Station', '点击半价卖出一件': 'Click to sell one for half price',
  '配送中': 'Deliveries', '件，下一件': ' item(s), next arrives in ', '秒后到货': ' seconds', '库存': 'Stock', '设备：': 'Equipment: ',
  '本局经营结束': 'Shift Complete', '仓库清仓': 'Clear Out Stock', '剩余食材按半价折现': 'Remaining ingredients are sold for half price', '确认结算': 'Confirm Results',
  '历史最高营收 ': 'Best Revenue ', '排行榜': 'Leaderboard', '暂无记录': 'No records yet', '快来成为第一个上榜的玩家吧！': 'Be the first player on the leaderboard!', '人气: ': 'Popularity: ',
  '我的分数': 'My Score', '历史最高分': 'High Score', '开始游戏来创造你的最高分吧！': 'Play a game to set your high score!', '恭喜上榜！': 'You made the leaderboard!',
  '你的分数 ': 'Your score ', ' 进入了排行榜！': ' made the leaderboard!', '输入你的昵称': 'Enter your name', '请输入昵称': 'Enter a name', '保存到排行榜': 'Save to Leaderboard', '稍后再说': 'Maybe Later',
  '返回主页': 'Return Home', '回到主页': 'Home', '游戏规则': 'Game Guide', '打开背景音乐': 'Turn music on', '关闭背景音乐': 'Turn music off', '打开音效': 'Turn sound on', '关闭音效': 'Turn sound off', '暂停': 'Paused',
  '进货与仓库': 'Supplies and Stock', '进货': 'Supplies', '仓库': 'Stock', '菜单': 'Menu', '排序': 'Sort', '排序方式': 'Sort options', '从低到高': 'Low to high', '利润 = 售价 − 食材总成本': 'Profit = sale price − ingredient cost', '订单': 'Orders',
  '安装中...': 'Installing...', '建造灶台': 'Build Station', '安装灶台': 'Install Station', '已做好': 'Ready', '丢弃菜品': 'Discard dish', '撤下': 'Remove', '从上方锅具仓库点击或拖入': 'Click cookware above or drag it here', '锅具仓库': 'Cookware Stock', '购买锅具': 'Buy Cookware', '关闭': 'Close', '购买 · ': 'Buy · ',
  '制作中': 'Cooking', '正在制作': 'Cooking', '烹饪': 'Cook', '上菜': 'Serve', '催单! ': 'Urgent! ', '博主': 'Food Blogger', '普通': 'Regular',
  '确认回到主页？': 'Return to the home screen?', '当前这局的游戏进度不会保存。确定后将结束本局并返回餐厅选择页面。': 'This game will not be saved. Returning now will end the game and take you to restaurant selection.', '继续游戏': 'Continue Playing', '确认返回主页': 'Return Home',
  '新手指引 · ': 'Tutorial · ', '关闭指引': 'Close Tutorial', '完成': 'Done', '下一步': 'Next', '汉堡和薯条卡通插画': 'Cartoon illustration of a burger and fries', '麻婆豆腐和筷子卡通插画': 'Cartoon illustration of mapo tofu and chopsticks',
  '没有空闲灶台放置可用于': 'No free station for ', '菜品的': ' dishes. Requires a ', '仓库已满!': ' stock is full!', '没有可用的': 'No available ', '卖出 ': 'Sold ', '卖出: ': 'Sold: ', '上菜: ': 'Served ', '开始建造灶台...': 'Building station...', '已购买': 'Purchased ', '，可放到空灶台上': '; place it on an empty station', '已将': 'Placed ', '放到灶台上': ' on a station', '已撤下': 'Removed ', '，可重新放置': '; ready to place again',
};

export const tr = (text: string, language: Language): string => {
  if (language === 'zh') return text;
  if (english[text]) return english[text];
  return Object.keys(english).sort((a, b) => b.length - a.length).reduce((result, source) =>
    result.includes(source) ? result.replaceAll(source, english[source]) : result, text);
};

export const localizeRestaurant = (restaurant: RestaurantConfig, language: Language): RestaurantConfig => language === 'zh' ? restaurant : ({
  ...restaurant,
  name: tr(restaurant.name, language), tagline: tr(restaurant.tagline, language),
  ingredients: Object.fromEntries(Object.entries(restaurant.ingredients).map(([id, ingredient]) => [id, ingredient && { ...ingredient, name: tr(ingredient.name, language) }])),
  recipes: restaurant.recipes.map(recipe => ({ ...recipe, name: tr(recipe.name, language) })),
  stationTypes: restaurant.stationTypes.map(type => ({ ...type, name: tr(type.name, language), equipmentLabel: tr(type.equipmentLabel, language) })),
  cookwareTypes: restaurant.cookwareTypes.map(item => ({ ...item, name: tr(item.name, language), description: tr(item.description, language) })),
});

export const getSavedLanguage = (): Language => {
  try { return localStorage.getItem('kitchenMaster_language') === 'en' ? 'en' : 'zh'; }
  catch { return 'zh'; }
};
