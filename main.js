//1
function safeParse(jsonStr) {
  try {
    const data = JSON.parse(jsonStr);
    return { ok: true, data }
  } catch (error) {
    return { ok: false, error: error.message }
  }
}

console.log(safeParse('{"name": "hello world"}'));
console.log(safeParse('{bad json}'));

//2
Promise.resolve(2)
  .then((num) => {
    return num * 3;
  })
  .then((num) => {
    throw new Error("ошибка");
  })
  .then((num) => {
    console.log("Итог:", num);
  })
  .catch((error) => {
    console.log("Произошла ошибка:", error.message);
  })
  .finally(() => {
    console.log("Операция завершена");
  });

//3
const orderJson = '{"hasIngredients": true}';

function makeDinner(hasIngredients) {
  if (!hasIngredients) {
    console.log("пицца не готова");
    return;
  }
  console.log("пицца готова!");
}

async function processOrder(orderJson) {
  const result = safeParse(orderJson);

  if (!result.ok) {
    console.error("Ошибка парсинга:", result.error);
    return;
  }

  const { hasIngredients } = result.data;
  makeDinner(hasIngredients);
}

processOrder('{"hasIngredients": true}');
processOrder('{bad json}');
processOrder('{"hasIngredients": false}');

//4
const acceptOrder = (order) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.name) {
        reject("Не найден имя клиента");
      } else {
        resolve({ ...order, accepted: true });
      }
    }, 1000);
  });


const cookOrder = (order) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (order.hasIngredients === false) {
        reject("Нет ингредиентов");
      } else {
        resolve({ ...order, cooked: true });
      }
    }, 2000);
  });

const deliverOrder = (order) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.address) {
        reject("адрес не указан");
      } else {
        resolve({ ...order, delivered: true });
      }
    }, 1500);
  });

const order = {
  name: "Elnur",
  hasIngredients: true,
  address: "bishkek",
};

acceptOrder(order)
  .then(cookOrder)
  .then(deliverOrder)
  .then((result) => {
    console.log("Заказ доставлен:", result);
  })
  .catch((error) => {
    console.error("Ошибка:", error);
  });
