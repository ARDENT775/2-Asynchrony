// Задания 1
function safeParse(jsonStr) {
  try {
    const data = JSON.parse(jsonStr);
    return {ok: true, data}
  } catch (error) {
    return {ok: false, error: error.message}
  }
}

console.log(safeParse('{"name": "Elmir"}'));
console.log(safeParse('{bad json}'));

// Задания 2
Promise.resolve(2)
.then((num) => {
  return num * 3;
})
.then((num) => {
  throw new Error("Код не работает");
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

// Задания 3
const orderJson = '{"hasIngredients": true}';

function makeDinner(hasIngredients) {
  if (!hasIngredients) {
    console.log("Нет ингредиентов, ужин не готов");
    return;
  }
  console.log("Ужин готов!");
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

// Задания 4
const acceptOrder = (order) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.name) {
        reject("Нет имени клиента");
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
        reject("Нет адреса доставки");
      } else {
        resolve({ ...order, delivered: true });
      }
    }, 1500);
  });

  const order = {
    name: "Elmir",
    hasIngredients: true,
    address: "Osh",
  };
  
  acceptOrder(order)
    .then(cookOrder)
    .then(deliverOrder)
    .then((result) => {
      console.log("Заказ выполнен:", result);
    })
    .catch((error) => {
      console.error("Ошибка:", error);
    });
  