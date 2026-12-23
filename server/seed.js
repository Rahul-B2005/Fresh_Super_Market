require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// SAMPLE PRICES (INR). Update them from the admin page. Names must match the 3D store.
const list = [
  ['Ponni rice 1 kg',70],['Aavin Nice milk 500 ml',20],['Aavin ghee 500 ml',400],['Aavin butter 100 g',70],['Toor dal 1 kg',160],['Gingelly oil 1 L',380],
  ['Sugar 1 kg',48],['Salt 1 kg',28],['Wheat atta 1 kg',65],['Sambar powder',85],['Filter coffee',160],['Tea powder',140],['Murukku',60],['Biscuits',30],['Appalam',45],['Mango pickle',90],['Bath soap',40],['Detergent 1 kg',130],
  ['Apple 1 kg',99],['Orange 1 kg',89],['Banana 1 kg',69],['Tomato 1 kg',30],['Green apple 1 kg',130],
  ['Mango 1 kg',120],['Grapes 1 kg',120],['Pomegranate 1 kg',160],['Papaya 1 kg',45],['Watermelon 1 kg',30],['Guava 1 kg',80],['Pineapple 1 pc',60],['Sapota 1 kg',90],['Muskmelon 1 kg',50],['Lemon 1 kg',100],['Coconut 1 pc',35],['Pear 1 kg',140],['Kiwi 1 kg',220],['Jackfruit 1 kg',70],['Custard apple 1 kg',150],['Dragon fruit 1 kg',200],['Strawberry 1 box',250],['Plum 1 kg',180],['Fig 1 box',260],['Mosambi 1 kg',80],
  ['Big onion 1 kg',50],['Small onion 1 kg',90],['Potato 1 kg',45],['Country tomato 1 kg',30],['Brinjal 1 kg',40],['Carrot 1 kg',55],['Beans 1 kg',60],['Beetroot 1 kg',45],['Cabbage 1 kg',30],['Cauliflower 1 kg',40],['Capsicum 1 kg',70],['Cucumber 1 kg',35],['Drumstick 1 kg',80],['Ladies finger 1 kg',50],['Pumpkin 1 kg',25],['Bottle gourd 1 pc',30],['Ridge gourd 1 kg',45],['Radish 1 kg',35],['Spinach 1 bunch',25],['Green chilli 1 kg',60],
  ['Bread loaf 1 pc',40],['Sweet bun 1 pc',15],['Rusk 1 pack',45],['Cake slice 1 pc',60],['Veg puff 1 pc',20],
];
const category = (n) =>
  /aavin|milk|butter|ghee/i.test(n) ? 'Dairy' :
  /soap|detergent/i.test(n) ? 'Household' :
  /bread|bun|rusk|cake|puff/i.test(n) ? 'Bakery' :
  /pickle|murukku|biscuit|appalam/i.test(n) ? 'Snacks' :
  /rice|dal|atta|sugar|salt|oil|powder|coffee|tea/i.test(n) ? 'Groceries' :
  /apple|orange|banana|mango|grape|pomegranate|papaya|watermelon|guava|pineapple|sapota|muskmelon|lemon|coconut|pear|kiwi|jackfruit|custard|dragon|strawberry|plum|fig|mosambi/i.test(n) ? 'Fruits' : 'Vegetables';

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(list.map(([name, price]) => ({ name, price, category: category(name), stock: 100 })));
  console.log(`Seeded ${list.length} products`);
  process.exit(0);
})();
