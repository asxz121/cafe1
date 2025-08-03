const moment = require("moment");
require("./src/db/mongoose");
const Sales = require("./src/models/sales");
const dateUtility = require("./src/common/date");

const run = async () => {
  let start = new Date("2021-06-01 05:30");
  let end = dateUtility.addMonth(start)

  let loop = new Date(start);
  
  let data = [];
  let total = 0;

  while (loop < end) {
    let dailyTotalPrice = 0;
    let tommorow = new Date(loop);

    tommorow = new Date(tommorow.setDate(loop.getDate() + 1));

    let daily = await Sales.find({
      branchID: '5f176b30f50935660dc5297d',
      time: {
        $gt: loop,
        $lte: tommorow
      }
    });

    if (daily.length === 0) {
      data.push({
        date: loop,
        totalPrice: 0,
      });
    } else {
      daily.forEach((d) => {
        dailyTotalPrice += d.totalprice;
      });

      data.push({
        date: loop,
        totalPrice: dailyTotalPrice,
      });
    }

    loop = tommorow;
    total += dailyTotalPrice;
  }
}

run();